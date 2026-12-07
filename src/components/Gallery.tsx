"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categoryLabels, type Category, type Photo } from "@/lib/gallery";
import { ChevronLeft, ChevronRight, CloseIcon, ExpandIcon } from "./Icons";

type Props = {
  photos: Photo[];
  filters?: boolean;
  initialCategory?: Category | "all";
  featured?: boolean;
};

const order: (Category | "all")[] = ["all", "construction", "renovation", "exterieur"];

export function Gallery({ photos, filters = false, initialCategory = "all", featured = true }: Props) {
  const [cat, setCat] = useState<Category | "all">(initialCategory);
  const [index, setIndex] = useState<number | null>(null);

  const visible = useMemo(() => (cat === "all" ? photos : photos.filter((p) => p.category === cat)), [cat, photos]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: photos.length };
    for (const p of photos) c[p.category] = (c[p.category] || 0) + 1;
    return c;
  }, [photos]);

  return (
    <div>
      {filters && (
        <div role="group" aria-label="Filtrer les réalisations" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {order.map((c) =>
            counts[c] ? (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-anthracite/15 px-5 text-[0.95rem] font-medium transition-colors hover:border-anthracite aria-pressed:border-anthracite aria-pressed:bg-anthracite aria-pressed:text-white"
              >
                {c === "all" ? "Toutes" : categoryLabels[c]}
                <span className="text-xs opacity-60">{counts[c]}</span>
              </button>
            ) : null,
          )}
        </div>
      )}

      <ul className="grid grid-flow-dense auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 md:grid-cols-3 lg:auto-rows-[260px] lg:grid-cols-4">
        {visible.map((p, i) => {
          const big = featured && i % 6 === 0;
          return (
            <li key={p.id} className={big ? "col-span-2 row-span-2" : "row-span-1"}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-mist text-left"
                aria-label={`Agrandir la photo : ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  placeholder="blur"
                  sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex translate-y-2 items-end justify-between gap-3 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase">{categoryLabels[p.category]}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur">
                    <ExpandIcon width={16} height={16} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {index !== null && visible[index] && (
        <Lightbox photos={visible} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
      )}
    </div>
  );
}

function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const opener = useRef<Element | null>(null);
  const photo = photos[index];
  const go = useCallback((d: number) => onIndex((index + d + photos.length) % photos.length), [index, photos.length, onIndex]);

  useEffect(() => {
    opener.current = document.activeElement;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visionneuse de photos"
      className="fixed inset-0 z-[80] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-8">
        <p className="text-sm text-white/70" aria-live="polite">
          {index + 1} / {photos.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer la visionneuse" className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
          <CloseIcon />
        </button>
      </div>
      <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image key={photo.id} src={photo.src} alt={photo.alt} fill sizes="100vw" placeholder="blur" className="animate-fade-up object-contain px-2 sm:px-24" />
        <button type="button" onClick={() => go(-1)} aria-label="Photo précédente" className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/25 sm:left-6">
          <ChevronLeft />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Photo suivante" className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/25 sm:right-6">
          <ChevronRight />
        </button>
      </div>
      <div className="px-4 py-5 text-center sm:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-stone uppercase">{categoryLabels[photo.category]}</p>
        <p className="mt-1 text-white/85">{photo.alt}</p>
      </div>
    </div>
  );
}
