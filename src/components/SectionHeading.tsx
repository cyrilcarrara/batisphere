import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, intro, align = "left", light = false, as: H = "h2" }: Props) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>}
      <H className={`mt-4 text-[2.1rem] font-normal sm:text-5xl ${light ? "text-cream" : "text-anthracite"}`}>{title}</H>
      {intro && <div className={`mt-5 text-lg ${light ? "text-cream/75" : "text-muted"}`}>{intro}</div>}
    </div>
  );
}
