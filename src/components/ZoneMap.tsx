/**
 * Carte schématique du secteur d'intervention (positions relatives approximatives).
 * SVG statique : aucun service tiers, aucun cookie, chargement instantané.
 */
const towns: { name: string; x: number; y: number; anchor?: "start" | "end" | "middle"; dx?: number; dy?: number }[] = [
  { name: "Carpentras", x: 238, y: 209, anchor: "middle", dx: 0, dy: 22 },
  { name: "Avignon", x: 45, y: 307, anchor: "start", dx: 10, dy: 4 },
  { name: "Châteauneuf-du-Pape", x: 66, y: 208, anchor: "start", dx: -6, dy: -12 },
  { name: "Pernes-les-Fontaines", x: 246, y: 262, anchor: "end", dx: -10, dy: 4 },
  { name: "L'Isle-sur-la-Sorgue", x: 241, y: 335, anchor: "end", dx: -10, dy: 4 },
  { name: "Cavaillon", x: 230, y: 411, anchor: "end", dx: -10, dy: 4 },
  { name: "Gordes", x: 360, y: 343, anchor: "start", dx: 10, dy: 4 },
  { name: "Apt", x: 517, y: 375, anchor: "start", dx: 10, dy: 4 },
  { name: "Bédoin", x: 344, y: 145, anchor: "start", dx: 10, dy: 4 },
  { name: "Malaucène", x: 306, y: 98, anchor: "end", dx: -10, dy: 4 },
  { name: "Vaison-la-Romaine", x: 259, y: 37, anchor: "end", dx: -10, dy: 4 },
  { name: "Sault", x: 528, y: 176, anchor: "end", dx: -10, dy: 4 },
  { name: "Lourmarin", x: 490, y: 479, anchor: "end", dx: -10, dy: 4 },
];

export function ZoneMap() {
  return (
    <figure className="relative">
      <svg viewBox="0 0 600 520" role="img" aria-labelledby="zone-title zone-desc" className="h-auto w-full">
        <title id="zone-title">Zone d&apos;intervention de La Bâtisphère</title>
        <desc id="zone-desc">
          Carte schématique du Vaucluse centrée sur Mazan, montrant le Mont Ventoux au nord-est, le Luberon au sud-est et le Grand Avignon à
          l&apos;ouest.
        </desc>
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A65E43" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#A65E43" stopOpacity="0" />
          </radialGradient>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#B9AA92" strokeWidth="1.2" />
          </pattern>
        </defs>

        <rect width="600" height="520" fill="#EAE8E3" />

        {/* Rhône et Durance */}
        <path d="M30 0 C 52 80, 20 160, 48 230 S 30 300, 40 330 S 18 440, 26 520" fill="none" stroke="#c9d3d6" strokeWidth="7" strokeLinecap="round" />
        <path d="M40 330 C 110 345, 170 390, 232 420 S 400 470, 600 492" fill="none" stroke="#c9d3d6" strokeWidth="5" strokeLinecap="round" />

        {/* Massifs */}
        <path d="M330 120 C 370 70, 400 62, 425 70 C 455 62, 500 82, 540 120 C 480 132, 400 136, 330 120 Z" fill="url(#hatch)" stroke="#B9AA92" strokeWidth="1" />
        <path d="M262 432 C 320 410, 400 400, 470 408 C 520 412, 565 425, 590 440 C 540 452, 470 456, 400 452 C 340 450, 290 446, 262 432 Z" fill="url(#hatch)" stroke="#B9AA92" strokeWidth="1" />

        {/* Zones */}
        <g fontFamily="var(--font-manrope), system-ui, sans-serif" fontWeight="700" fontSize="12" letterSpacing="2.4" fill="#8A4A33">
          <text x="435" y="56" textAnchor="middle">MONT VENTOUX</text>
          <text x="420" y="504" textAnchor="middle">LUBERON</text>
          <text x="92" y="372" textAnchor="middle">GRAND AVIGNON</text>
        </g>
        <ellipse cx="92" cy="290" rx="70" ry="60" fill="#D8CCB9" fillOpacity="0.45" stroke="#B9AA92" strokeDasharray="4 5" />

        {/* Rayon d'intervention */}
        <circle cx="302" cy="208" r="150" fill="url(#halo)" />
        <circle cx="302" cy="208" r="150" fill="none" stroke="#A65E43" strokeOpacity="0.35" strokeDasharray="3 7" />
        <circle cx="302" cy="208" r="250" fill="none" stroke="#A65E43" strokeOpacity="0.18" strokeDasharray="3 9" />

        {/* Villes */}
        <g fontFamily="var(--font-manrope), system-ui, sans-serif" fontSize="13" fill="#3d3a36">
          {towns.map((t) => (
            <g key={t.name}>
              <circle cx={t.x} cy={t.y} r="3.5" fill="#242424" />
              <text x={t.x + (t.dx ?? 0)} y={t.y + (t.dy ?? 0)} textAnchor={t.anchor ?? "start"}>
                {t.name}
              </text>
            </g>
          ))}
        </g>

        {/* Mazan */}
        <g>
          <circle cx="302" cy="208" r="18" fill="#A65E43" fillOpacity="0.18">
            <animate attributeName="r" values="12;26;12" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.3;0;0.3" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="302" cy="208" r="8" fill="#A65E43" stroke="#F7F6F2" strokeWidth="3" />
          <rect x="316" y="190" width="78" height="30" rx="15" fill="#242424" />
          <text x="355" y="210" textAnchor="middle" fontFamily="var(--font-manrope), system-ui, sans-serif" fontSize="14" fontWeight="700" fill="#F7F6F2">
            Mazan
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted">Carte schématique du secteur – positions indicatives.</figcaption>
    </figure>
  );
}
