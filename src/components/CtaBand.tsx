import Image from "next/image";
import { Button } from "./Button";
import { PhoneIcon, ArrowIcon } from "./Icons";
import { site } from "@/lib/site";
import { byId } from "@/lib/gallery";
import { Reveal } from "./Reveal";

type Props = { title?: string; text?: string };

export function CtaBand({
  title = "Vous avez un projet de construction ou de rénovation ?",
  text = "Échangeons sur votre projet et étudions ensemble les solutions adaptées à vos besoins.",
}: Props) {
  const photo = byId("batiment-pierre");
  return (
    <section className="relative isolate overflow-hidden bg-anthracite py-24 text-white sm:py-32">
      <Image src={photo.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40" placeholder="blur" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-anthracite via-anthracite/85 to-anthracite/40" />
      <Reveal className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Devis gratuit</p>
          <h2 className="mt-4 text-4xl font-light sm:text-5xl">{title}</h2>
          <p className="mt-6 text-lg text-white/80">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref} variant="light" ariaLabel={`Appeler maintenant le ${site.phone}`}>
              <PhoneIcon width={18} height={18} /> Appeler maintenant
            </Button>
            <Button href="/contact">
              Demander un devis <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Ou par téléphone au <a href={site.phoneHref} className="font-semibold text-white underline-offset-4 hover:underline">{site.phone}</a>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
