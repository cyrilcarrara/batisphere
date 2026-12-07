import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-anthracite pt-24 text-cream">
      <div className="container-x py-20">
        <p className="eyebrow eyebrow-light">Erreur 404</p>
        <h1 className="mt-4 max-w-2xl text-5xl font-light sm:text-6xl">Cette page est introuvable.</h1>
        <p className="mt-6 max-w-xl text-lg text-cream/75">La page que vous cherchez a peut-être été déplacée. Revenez à l&apos;accueil ou contactez-nous.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Retour à l&apos;accueil</Button>
          <Button href="/contact" variant="outline-light">Nous contacter</Button>
        </div>
      </div>
    </section>
  );
}
