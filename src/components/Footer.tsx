import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-28 text-cream/70 md:pb-0">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:py-20">
        <div>
          <Link href="/" aria-label="La Bâtisphère – accueil">
            <Logo light />
          </Link>
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">
            Entreprise de maçonnerie basée à Mazan (84) : construction sur mesure, rénovation de bâtiments anciens et
            aménagement extérieur dans le Vaucluse.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-stone uppercase">Navigation</h2>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-stone uppercase">Prestations</h2>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/prestations/${s.slug}`} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-stone uppercase">Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 text-lg font-semibold text-cream hover:text-white">
                <PhoneIcon width={18} height={18} className="text-terracotta" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 break-all hover:text-white">
                <MailIcon width={18} height={18} className="shrink-0 text-terracotta" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <PinIcon width={18} height={18} className="mt-1 shrink-0 text-terracotta" />
              <span>
                {site.city}, {site.department} ({site.postalCode.slice(0, 2)})
                <br />
                Mont Ventoux · Luberon · Grand Avignon
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.85rem] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} La Bâtisphère – Maçon à Mazan, Vaucluse</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
            <li><Link href="/politique-de-confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
