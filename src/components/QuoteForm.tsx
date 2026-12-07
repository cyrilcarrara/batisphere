"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { FILE_RULES, LIMITS, projectTypes, validateFields, type FieldErrors } from "@/lib/quote";
import { site } from "@/lib/site";
import { CheckIcon, ClipIcon, CloseIcon, PhoneIcon } from "./Icons";

type Status = "idle" | "sending" | "success" | "error";

/** Réduit les photos volumineuses dans le navigateur avant l'envoi (JPEG, 2000 px max). */
async function compressImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600_000) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.8));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

const fmt = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} Mo` : `${Math.max(1, Math.round(n / 1024))} Ko`);

export function QuoteForm() {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [type, setType] = useState("");
  const [descLen, setDescLen] = useState(0);
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const p = new URLSearchParams(window.location.search).get("projet");
    if (p && projectTypes.some((t) => t.value === p)) setType(p);
  }, []);

  const id = (n: string) => `${uid}-${n}`;
  const total = files.reduce((n, f) => n + f.size, 0);

  async function addFiles(list: FileList | null) {
    if (!list?.length) return;
    setProcessing(true);
    const incoming = Array.from(list).filter((f) => {
      const ext = f.name.toLowerCase().slice(f.name.lastIndexOf("."));
      return FILE_RULES.accept.includes(f.type) || FILE_RULES.extensions.includes(ext);
    });
    const rejected = list.length - incoming.length;
    const compressed = await Promise.all(incoming.map(compressImage));
    const next = [...files, ...compressed].slice(0, FILE_RULES.maxFiles);
    setFiles(next);
    setProcessing(false);
    const sum = next.reduce((n, f) => n + f.size, 0);
    setErrors((e) => ({
      ...e,
      fichiers:
        rejected > 0
          ? "Seuls les fichiers JPG, PNG, WebP, HEIC et PDF sont acceptés."
          : files.length + compressed.length > FILE_RULES.maxFiles
            ? `${FILE_RULES.maxFiles} fichiers maximum.`
            : sum > FILE_RULES.maxTotalBytes
              ? "Les fichiers dépassent 4 Mo au total : retirez-en un ou plusieurs."
              : undefined,
    }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = {
      nom: String(fd.get("nom") || ""),
      telephone: String(fd.get("telephone") || ""),
      email: String(fd.get("email") || ""),
      commune: String(fd.get("commune") || ""),
      type: String(fd.get("type") || ""),
      description: String(fd.get("description") || ""),
      consentement: fd.get("consentement") === "oui",
    };
    const errs = validateFields(values);
    if (total > FILE_RULES.maxTotalBytes) errs.fichiers = "Les fichiers dépassent 4 Mo au total : retirez-en un ou plusieurs.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    fd.delete("fichiers");
    files.forEach((f) => fd.append("fichiers", f, f.name));
    fd.set("startedAt", String(startedAt.current));

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/devis", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        form.reset();
        setFiles([]);
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (data.fields) setErrors(data.fields);
      setStatus("error");
      setMessage(data.error || `Une erreur est survenue. Merci de réessayer ou de nous appeler au ${site.phone}.`);
    } catch {
      setStatus("error");
      setMessage(`Connexion impossible. Vérifiez votre connexion internet ou appelez-nous au ${site.phone}.`);
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[1.75rem] bg-white p-8 text-center outline-none sm:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-terracotta text-white">
          <CheckIcon width={30} height={30} />
        </span>
        <h2 className="mt-6 text-3xl font-normal">Merci, votre demande est bien envoyée.</h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Nous avons bien reçu votre projet et revenons vers vous pour en discuter. Pour toute question en attendant, vous pouvez nous joindre
          au{" "}
          <a href={site.phoneHref} className="font-semibold text-anthracite">
            {site.phone}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 font-semibold text-terracotta-dark underline underline-offset-4">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const input =
    "mt-2 block w-full rounded-xl border border-anthracite/15 bg-cream px-4 py-3.5 text-base text-anthracite placeholder:text-muted/60 transition-colors focus:border-anthracite focus:bg-white focus:outline-none aria-[invalid=true]:border-red-700";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-[1.75rem] bg-white p-6 sm:p-10" aria-describedby={id("intro")}>
      <h2 className="text-3xl font-normal">Votre demande de devis</h2>
      <p id={id("intro")} className="mt-2 text-muted">
        Gratuit et sans engagement. Les champs marqués d&apos;un <span className="text-terracotta-dark">*</span> sont obligatoires.
      </p>

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {status === "error" && message && (
          <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.95rem] text-red-800">
            {message}
          </p>
        )}
      </div>

      {/* Champ piège anti-robots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Ne pas remplir</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id={id("nom")} label="Nom et prénom" error={errors.nom} required>
          <input id={id("nom")} name="nom" autoComplete="name" maxLength={LIMITS.name} className={input} aria-invalid={!!errors.nom} aria-describedby={errors.nom ? id("nom-err") : undefined} />
        </Field>
        <Field id={id("telephone")} label="Téléphone" error={errors.telephone} required>
          <input id={id("telephone")} name="telephone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="06 00 00 00 00" className={input} aria-invalid={!!errors.telephone} aria-describedby={errors.telephone ? id("telephone-err") : undefined} />
        </Field>
        <Field id={id("email")} label="Adresse email" error={errors.email} required>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" maxLength={LIMITS.email} placeholder="vous@exemple.fr" className={input} aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} />
        </Field>
        <Field id={id("commune")} label="Commune du chantier" error={errors.commune} required>
          <input id={id("commune")} name="commune" autoComplete="address-level2" maxLength={LIMITS.city} placeholder="Ex. : Mazan" className={input} aria-invalid={!!errors.commune} aria-describedby={errors.commune ? id("commune-err") : undefined} />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[0.95rem] font-semibold">
          Type de projet <span className="text-terracotta-dark">*</span>
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2" aria-describedby={errors.type ? id("type-err") : undefined}>
          {projectTypes.map((p) => (
            <label
              key={p.value}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-anthracite/15 bg-cream px-4 py-3 text-[0.95rem] transition-colors hover:border-anthracite has-[:checked]:border-terracotta has-[:checked]:bg-terracotta/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta"
            >
              <input type="radio" name="type" value={p.value} checked={type === p.value} onChange={() => setType(p.value)} className="h-4 w-4 accent-[#A65E43]" />
              {p.label}
            </label>
          ))}
        </div>
        {errors.type && <ErrorText id={id("type-err")}>{errors.type}</ErrorText>}
      </fieldset>

      <div className="mt-6">
        <Field id={id("description")} label="Description du projet" error={errors.description} required>
          <textarea
            id={id("description")}
            name="description"
            rows={6}
            maxLength={LIMITS.description}
            onChange={(e) => setDescLen(e.target.value.length)}
            placeholder="Nature des travaux, surfaces approximatives, délais souhaités…"
            className={`${input} resize-y`}
            aria-invalid={!!errors.description}
            aria-describedby={`${id("description-help")}${errors.description ? ` ${id("description-err")}` : ""}`}
          />
        </Field>
        <p id={id("description-help")} className="mt-1.5 text-right text-xs text-muted">
          {descLen} / {LIMITS.description}
        </p>
      </div>

      <div className="mt-4">
        <span className="text-[0.95rem] font-semibold">Photos ou documents (facultatif)</span>
        <label
          htmlFor={id("fichiers")}
          className="mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-anthracite/25 bg-cream px-4 py-7 text-center transition-colors hover:border-anthracite has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta"
        >
          <ClipIcon className="text-terracotta" />
          <span className="font-semibold">{processing ? "Préparation des fichiers…" : "Ajouter des photos ou des plans"}</span>
          <span className="text-sm text-muted">JPG, PNG, WebP, HEIC ou PDF · {FILE_RULES.maxFiles} fichiers · 4 Mo au total</span>
          <input
            id={id("fichiers")}
            name="fichiers"
            type="file"
            multiple
            accept={[...FILE_RULES.accept, ...FILE_RULES.extensions].join(",")}
            className="sr-only"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
            aria-describedby={errors.fichiers ? id("fichiers-err") : undefined}
          />
        </label>
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-lg bg-mist px-4 py-2.5 text-sm">
                <span className="truncate">{f.name}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="text-muted">{fmt(f.size)}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = files.filter((_, j) => j !== i);
                      setFiles(next);
                      if (next.reduce((n, x) => n + x.size, 0) <= FILE_RULES.maxTotalBytes) setErrors((e) => ({ ...e, fichiers: undefined }));
                    }}
                    aria-label={`Retirer ${f.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-white"
                  >
                    <CloseIcon width={16} height={16} />
                  </button>
                </span>
              </li>
            ))}
            <li className="text-right text-xs text-muted">Total : {fmt(total)} / 4 Mo</li>
          </ul>
        )}
        {errors.fichiers && <ErrorText id={id("fichiers-err")}>{errors.fichiers}</ErrorText>}
      </div>

      <div className="mt-7">
        <label className="flex cursor-pointer items-start gap-3 text-[0.92rem] leading-relaxed text-muted">
          <input type="checkbox" name="consentement" value="oui" className="mt-1 h-5 w-5 shrink-0 accent-[#A65E43]" aria-invalid={!!errors.consentement} aria-describedby={errors.consentement ? id("consentement-err") : undefined} />
          <span>
            J&apos;accepte que les informations saisies soient utilisées par La Bâtisphère pour traiter ma demande de devis et me recontacter.
            Elles ne sont ni cédées ni utilisées à d&apos;autres fins. <span className="text-terracotta-dark">*</span>{" "}
            <Link href="/politique-de-confidentialite" className="font-semibold text-anthracite underline underline-offset-4">
              En savoir plus
            </Link>
          </span>
        </label>
        {errors.consentement && <ErrorText id={id("consentement-err")}>{errors.consentement}</ErrorText>}
      </div>

      <button
        type="submit"
        disabled={status === "sending" || processing}
        className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-terracotta px-8 text-base font-semibold text-white shadow-[0_10px_30px_-12px_rgba(166,94,67,0.7)] transition-colors hover:bg-terracotta-dark disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> Envoi en cours…
          </>
        ) : (
          "Envoyer ma demande de devis"
        )}
      </button>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
        Vous préférez parler de votre projet ?
        <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-anthracite">
          <PhoneIcon width={15} height={15} /> {site.phone}
        </a>
      </p>
    </form>
  );
}

function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.95rem] font-semibold">
        {label} {required && <span className="text-terracotta-dark">*</span>}
      </label>
      {children}
      {error && <ErrorText id={`${id}-err`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-700">
      {children}
    </p>
  );
}
