import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalLayout({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} breadcrumb={[{ name: title, path }]} compact />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl space-y-10 text-[1.02rem] text-muted [&_a]:font-semibold [&_a]:text-anthracite [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-anthracite [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_strong]:text-anthracite [&_ul]:mt-3 [&_ul]:space-y-1">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

export const Todo = ({ children }: { children: ReactNode }) => (
  <mark className="rounded bg-stone/50 px-1.5 py-0.5 text-anthracite">{children}</mark>
);
