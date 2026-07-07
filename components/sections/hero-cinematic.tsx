"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { heroVideo, imageBank, resortStats } from "@/lib/site-data";

export function HeroCinematic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      data-nav-theme="dark"
      className="relative min-h-[100svh] overflow-hidden bg-forest-950 text-sand-50"
    >
      <video
        aria-hidden="true"
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        poster={imageBank.heroPoster}
        className="absolute inset-0 h-full w-full object-cover opacity-72"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,36,27,0.9),rgba(13,36,27,0.38),rgba(13,36,27,0.72))]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(0deg,#fbf8f0,rgba(251,248,240,0))]" />

      <div className="container-luxury relative z-10 flex min-h-[100svh] flex-col justify-end pb-10 pt-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p className="eyebrow text-gold-300">Kahapola, Piliyandala</p>
          <h1 className="mt-6 max-w-4xl font-serif text-6xl leading-none md:text-8xl lg:text-9xl">
            Escape Into Nature&apos;s Hidden Paradise
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-sand-100/88 md:text-xl">
            Experience luxury, biodiversity, wellness, and authentic Sri Lankan nature.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/contact">
                Register Interest <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-sand-50/40 text-sand-50 hover:bg-sand-50 hover:text-forest-950">
              <Link href="/experiences">Explore Experiences</Link>
            </Button>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-px bg-sand-50/18 md:grid-cols-5">
          {resortStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-forest-950/35 px-5 py-5 backdrop-blur-sm"
            >
              <p className="font-serif text-3xl text-gold-300">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-sand-50/72">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#welcome"
        className="focus-ring absolute bottom-7 right-7 z-20 hidden size-12 place-items-center border border-sand-50/35 text-sand-50 transition hover:border-gold-300 hover:text-gold-300 md:grid"
        aria-label="Scroll to welcome story"
      >
        <ArrowDown aria-hidden="true" className="size-5" />
      </a>
    </section>
  );
}
