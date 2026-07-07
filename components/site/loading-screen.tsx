"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { siteConfig } from "@/lib/site-data";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHidden(true);
      return;
    }

    const fallback = window.setTimeout(() => setHidden(true), 2400);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            window.clearTimeout(fallback);
            setHidden(true);
          }
        })
        .fromTo(markRef.current, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6 })
        .to(markRef.current, { y: -10, duration: 0.45 }, "+=0.2")
        .to(rootRef.current, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "-=0.15");
    }, rootRef);

    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, []);

  if (hidden) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="animate-loader-exit pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-forest-950 text-sand-50"
      role="status"
      aria-live="polite"
      aria-label="Loading Paddy's Paradise"
    >
      <div ref={markRef} className="text-center">
        <Image
          src={siteConfig.logo}
          alt=""
          width={170}
          height={150}
          priority
          className="mx-auto mb-6 h-32 w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
        />
        <p className="font-serif text-4xl">Paddy&apos;s Paradise</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-300">
          Eco Luxury Sri Lanka
        </p>
      </div>
    </div>
  );
}
