import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { imageBank } from "@/lib/site-data";

export function CtaBand({
  title = "Ready to experience sustainable luxury?",
  text = "Paddy's Paradise is currently under construction. Share your interest now and the team will contact you when opening updates and future availability are ready.",
  buttonLabel = "Register Interest"
}: {
  title?: string;
  text?: string;
  buttonLabel?: string;
}) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-forest-950 py-20 text-sand-50"
    >
      <Image
        src={imageBank.pond}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-32"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,36,27,0.96),rgba(13,36,27,0.76))]" />
      <div className="container-luxury relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold-300">Private inquiry</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-sand-100/78">
            {text}
          </p>
        </div>
        <Button asChild variant="gold" size="lg">
          <Link href="/contact">
            {buttonLabel} <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
