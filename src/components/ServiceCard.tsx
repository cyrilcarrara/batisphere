import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { ArrowIcon } from "./Icons";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const href = `/prestations/${service.slug}`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_0_rgba(36,36,36,0.06)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(36,36,36,0.4)]">
      <div className="relative aspect-[4/3.4] overflow-hidden">
        <Image
          src={service.cardImage.src}
          alt={service.cardImage.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.06]"
        />
        <span className="absolute top-5 left-5 rounded-full bg-cream/90 px-3 py-1 font-display text-sm text-anthracite backdrop-blur">
          0{index + 1}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="text-2xl font-normal sm:text-[1.7rem]">
          <Link href={href} className="after:absolute after:inset-0">
            {service.title}
          </Link>
        </h3>
        <p className="mt-4 flex-1 text-muted">{service.cardText}</p>
        <span className="mt-7 inline-flex items-center gap-2 font-semibold text-terracotta-dark">
          Découvrir
          <span className="grid h-9 w-9 place-items-center rounded-full border border-terracotta/30 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-terracotta group-hover:text-white">
            <ArrowIcon width={16} height={16} />
          </span>
        </span>
      </div>
    </article>
  );
}
