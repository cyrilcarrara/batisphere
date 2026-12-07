import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const PhoneIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.6C10.5 20.1 3.9 13.5 3.4 5.7A1.6 1.6 0 0 1 5 4Z" /></svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base(p)}><path d="m15 5-7 7 7 7" /></svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base(p)}><path d="m9 5 7 7-7 7" /></svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const ExpandIcon = (p: P) => (
  <svg {...base(p)}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
);
export const StarIcon = (p: P) => (
  <svg {...base({ ...p, fill: "currentColor", stroke: "none" })}><path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7L12 3Z" /></svg>
);
export const ClipIcon = (p: P) => (
  <svg {...base(p)}><path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" /></svg>
);
/* Icônes des arguments */
export const HandshakeIcon = (p: P) => (
  <svg {...base(p)}><path d="M3 8.5 7 5l3 1.5h4L17 5l4 3.5M3 8.5V14l2 1M21 8.5V14l-5 4-3.5-2.5M8 15l2.5 2.5a1.5 1.5 0 0 0 2.1-2.1L10 12.8l2-2 3 3" /></svg>
);
export const DetailIcon = (p: P) => (
  <svg {...base(p)}><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5M8 10.5h5M10.5 8v5" /></svg>
);
export const PlanIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 4h16v16H4zM4 10h7v10M11 4v3M15 10h5M15 10v4" /></svg>
);
export const MountainIcon = (p: P) => (
  <svg {...base(p)}><path d="m2.5 19 6.5-11 4 6.5 2.5-3.5 6 8H2.5Z" /><path d="m7.4 10.7 1.6 1.3 1.5-1.2" /></svg>
);
export const TrowelIcon = (p: P) => (
  <svg {...base(p)}><path d="M14 4 4 14l6 6 10-10-6-6ZM16.5 6.5l3-3" /></svg>
);
