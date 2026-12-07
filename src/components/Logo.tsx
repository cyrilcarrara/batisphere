type Props = { light?: boolean; className?: string };

/** Monogramme : une arche maçonnée inscrite dans une sphère, posée sur son assise. */
export function Logo({ light = false, className = "" }: Props) {
  const ink = light ? "#F7F6F2" : "#242424";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke={ink} strokeWidth="1.5" />
        <path d="M11 29V19a9 9 0 0 1 18 0v10" fill="none" stroke="#A65E43" strokeWidth="2.4" />
        <path d="M16 29v-9a4 4 0 0 1 8 0v9" fill="none" stroke={ink} strokeWidth="1.5" />
        <path d="M7 29.5h26" stroke={ink} strokeWidth="1.5" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-medium tracking-tight" style={{ color: ink }}>
          La Bâtisphère
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-semibold tracking-[0.28em] uppercase ${light ? "text-stone" : "text-muted"}`}
        >
          Construire &amp; Rénover
        </span>
      </span>
    </span>
  );
}
