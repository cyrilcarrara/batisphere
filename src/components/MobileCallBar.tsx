import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

/** Barre d'action flottante, visible uniquement sur mobile. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-anthracite/10 bg-cream/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="flex gap-3">
        <a
          href={site.phoneHref}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-anthracite font-semibold text-white"
          aria-label={`Appeler La Bâtisphère au ${site.phone}`}
        >
          <PhoneIcon width={18} height={18} /> Appeler
        </a>
        <Link href="/contact" className="flex min-h-12 flex-[1.3] items-center justify-center rounded-full bg-terracotta font-semibold text-white">
          Devis gratuit
        </Link>
      </div>
    </div>
  );
}
