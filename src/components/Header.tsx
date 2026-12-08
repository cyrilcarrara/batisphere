"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { CloseIcon, MenuIcon, PhoneIcon, MailIcon, ArrowIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-cream/95 text-anthracite shadow-[0_1px_0_rgba(36,36,36,0.08),0_12px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur-md" : "bg-transparent text-white"
      }`}
    >
      {/* Bandeau d'information (desktop) */}
      <div
        className={`hidden overflow-hidden border-b transition-all duration-500 lg:block ${
          solid ? "max-h-0 border-transparent opacity-0" : "max-h-12 border-white/15 opacity-100"
        }`}
      >
        <div className="container-x flex h-10 items-center justify-between text-[0.8rem] text-white/80">
          <p>Basés à Mazan, nous intervenons dans le Ventoux, le Luberon et le Grand Avignon</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <MailIcon width={15} height={15} /> {site.email}
            </a>
            <span className="text-white/40">|</span>
            <span>Devis gratuit</span>
          </div>
        </div>
      </div>

      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="La Bâtisphère – retour à l'accueil" className="shrink-0">
          <Logo light={!solid} />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.href === "/prestations" ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-flex px-3.5 py-2 text-[0.95rem] font-medium after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                  <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-80 rounded-2xl bg-white p-2 text-anthracite shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/prestations/${s.slug}`}
                            className="flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] transition-colors hover:bg-mist"
                          >
                            {s.title}
                            <ArrowIcon width={16} height={16} className="text-terracotta" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-flex px-3.5 py-2 text-[0.95rem] font-medium after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2.5 text-[0.95rem] font-semibold xl:inline-flex"
            aria-label={`Appeler La Bâtisphère au ${site.phone}`}
          >
            <span className={`grid h-10 w-10 place-items-center rounded-full ${solid ? "bg-mist" : "bg-white/15"}`}>
              <PhoneIcon width={18} height={18} />
            </span>
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-terracotta px-6 text-[0.92rem] font-semibold text-white transition-colors hover:bg-terracotta-dark sm:inline-flex"
          >
            Demander un devis
          </Link>
          <a
            href={site.phoneHref}
            aria-label={`Appeler le ${site.phone}`}
            className={`grid h-11 w-11 place-items-center rounded-full xl:hidden ${solid ? "bg-mist" : "bg-white/15"}`}
          >
            <PhoneIcon width={20} height={20} />
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Ouvrir le menu"
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? "bg-anthracite text-white" : "bg-white text-anthracite"}`}
          >
            <MenuIcon width={22} height={22} />
          </button>
        </div>
      </div>

    </header>

      {/* Menu mobile : rendu hors du <header>, dont le flou (backdrop-filter) piégerait un élément fixed */}
      <div
        id="menu-mobile"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-anthracite text-cream lg:hidden"
      >
        <div className="container-x flex h-[72px] shrink-0 items-center justify-between">
          <Logo light />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              menuBtn.current?.focus();
            }}
            aria-label="Fermer le menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
          >
            <CloseIcon width={22} height={22} />
          </button>
        </div>
        <nav aria-label="Navigation mobile" className="container-x flex-1 py-8">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block border-b border-white/10 py-4 font-display text-3xl aria-[current=page]:text-stone"
                >
                  {item.label}
                </Link>
                {item.href === "/prestations" && (
                  <ul className="space-y-1 border-b border-white/10 py-3 pl-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/prestations/${s.slug}`} className="flex items-center gap-3 py-2 text-cream/75">
                          <span className="h-px w-4 bg-terracotta" /> {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-x shrink-0 space-y-3 pb-10">
          <a href={site.phoneHref} className="flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 text-lg font-semibold">
            <PhoneIcon width={20} height={20} /> {site.phone}
          </a>
          <Link href="/contact" className="flex min-h-14 items-center justify-center rounded-full bg-terracotta text-lg font-semibold text-white">
            Demander un devis gratuit
          </Link>
        </div>
      </div>
    </>
  );
}
