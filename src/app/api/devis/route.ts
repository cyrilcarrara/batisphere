import { NextResponse, type NextRequest } from "next/server";
import { FILE_RULES, projectTypes, validateFields, type FieldErrors } from "@/lib/quote";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------- Limitation de débit (par instance) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

/* ---------- Utilitaires ---------- */
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim() : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

function sniff(buf: Uint8Array): string | null {
  const b = (i: number) => buf[i];
  if (b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) return "image/jpeg";
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47) return "image/png";
  if (b(0) === 0x25 && b(1) === 0x50 && b(2) === 0x44 && b(3) === 0x46) return "application/pdf";
  const ascii = (s: number, e: number) => String.fromCharCode(...buf.slice(s, e));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp" && /^(heic|heix|hevc|mif1|msf1|heim|heis)$/.test(ascii(8, 12))) return "image/heic";
  return null;
}

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  // 1. Contrôle d'origine (protection CSRF basique)
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json(403, { ok: false, error: "Origine de la requête non autorisée." });
  }

  // 2. Limitation de débit
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "inconnu";
  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "Trop de demandes envoyées. Merci de réessayer dans quelques minutes ou de nous appeler." });
  }

  const len = Number(req.headers.get("content-length") || 0);
  if (len > FILE_RULES.maxTotalBytes + 200_000) {
    return json(413, { ok: false, error: "Les fichiers joints sont trop volumineux (4 Mo maximum au total)." });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json(400, { ok: false, error: "Requête invalide." });
  }

  // 3. Anti-spam : champ piège + délai minimal de remplissage
  const startedAt = Number(clean(form.get("startedAt")));
  if (clean(form.get("website")) !== "" || !startedAt || Date.now() - startedAt < 3000) {
    // Réponse neutre pour ne pas renseigner les robots.
    return json(200, { ok: true });
  }

  // 4. Validation des champs
  const values = {
    nom: oneLine(clean(form.get("nom"))),
    telephone: oneLine(clean(form.get("telephone"))),
    email: oneLine(clean(form.get("email"))),
    commune: oneLine(clean(form.get("commune"))),
    type: clean(form.get("type")),
    description: clean(form.get("description")),
    consentement: clean(form.get("consentement")) === "oui",
  };
  const errors: FieldErrors = validateFields(values);

  // 5. Validation des pièces jointes
  const files = form.getAll("fichiers").filter((f): f is File => typeof f !== "string" && f.size > 0);
  const attachments: { filename: string; content: string }[] = [];
  if (files.length > FILE_RULES.maxFiles) errors.fichiers = `${FILE_RULES.maxFiles} fichiers maximum.`;
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > FILE_RULES.maxTotalBytes) errors.fichiers = "Les fichiers joints dépassent 4 Mo au total.";
  if (!errors.fichiers) {
    for (const f of files) {
      const buf = new Uint8Array(await f.arrayBuffer());
      const type = sniff(buf);
      if (!type) {
        errors.fichiers = `Le fichier « ${f.name} » n'est pas une image (JPG, PNG, WebP, HEIC) ou un PDF.`;
        break;
      }
      const ext = type === "application/pdf" ? "pdf" : type.split("/")[1].replace("jpeg", "jpg");
      const base = f.name.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[^\w-]+/g, "-").slice(0, 60) || "piece-jointe";
      attachments.push({ filename: `${base}.${ext}`, content: Buffer.from(buf).toString("base64") });
    }
  }

  if (Object.keys(errors).length) {
    return json(422, { ok: false, error: "Certains champs sont à corriger.", fields: errors });
  }

  // 6. Envoi de l'email via l'API Resend
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) {
    console.error("[devis] RESEND_API_KEY ou CONTACT_FROM_EMAIL manquant : impossible d'envoyer la demande.");
    return json(503, {
      ok: false,
      error: `Le service d'envoi est momentanément indisponible. Merci de nous contacter au ${site.phone} ou à ${site.email}.`,
    });
  }

  const typeLabel = projectTypes.find((p) => p.value === values.type)?.label ?? values.type;
  const rows: [string, string][] = [
    ["Nom", values.nom],
    ["Téléphone", values.telephone],
    ["Email", values.email],
    ["Commune du chantier", values.commune],
    ["Type de projet", typeLabel],
  ];
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#242424;background:#f7f6f2;padding:24px">
<div style="max-width:620px;margin:auto;background:#fff;border-radius:12px;padding:28px">
<p style="margin:0;color:#a65e43;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:bold">Nouvelle demande de devis</p>
<h1 style="font-size:22px;margin:8px 0 20px">${esc(values.nom)} – ${esc(values.commune)}</h1>
<table style="width:100%;border-collapse:collapse;font-size:15px">${rows
    .map(([k, v]) => `<tr><td style="padding:8px 0;color:#5c5852;width:42%;border-bottom:1px solid #eae8e3">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eae8e3"><strong>${esc(v)}</strong></td></tr>`)
    .join("")}</table>
<h2 style="font-size:16px;margin:24px 0 8px">Description du projet</h2>
<p style="white-space:pre-wrap;line-height:1.6;margin:0">${esc(values.description)}</p>
<p style="margin-top:24px;font-size:13px;color:#5c5852">${attachments.length} pièce(s) jointe(s). Répondez directement à cet email pour contacter le client.</p>
</div></body></html>`;
  const text = `Nouvelle demande de devis\n\n${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\nDescription :\n${values.description}\n\n${attachments.length} pièce(s) jointe(s).`;

  try {
    const res = await fetch(`${process.env.EMAIL_API_URL || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Demande de devis – ${typeLabel} – ${values.commune}`.slice(0, 180),
        html,
        text,
        attachments: attachments.length ? attachments : undefined,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error("[devis] Échec de l'envoi :", res.status, await res.text().catch(() => ""));
      throw new Error("send failed");
    }
  } catch {
    return json(502, {
      ok: false,
      error: `L'envoi de votre demande a échoué. Merci de réessayer ou de nous contacter au ${site.phone}.`,
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: "Méthode non autorisée." });
}
