import Image from "next/image";
import { Button } from "@/components/ui/button";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  cta
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section
      data-nav-theme="dark"
      className="relative min-h-[72vh] overflow-hidden bg-forest-950 text-sand-50"
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,36,27,0.88),rgba(13,36,27,0.34),rgba(13,36,27,0.58))]" />
      <div className="container-luxury relative z-10 flex min-h-[72vh] items-end pb-16 pt-32">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold-300">{eyebrow}</p>
          <h1 className="mt-5 font-serif text-5xl leading-none md:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-sand-100/86">
            {intro}
          </p>
          {cta ? (
            <Button asChild variant="gold" className="mt-8">
              <a href={cta.href}>{cta.label}</a>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
