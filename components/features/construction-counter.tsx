"use client";

import { useEffect, useRef, useState } from "react";

export function ConstructionCounter() {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1200;

        const tick = (time: number) => {
          const progress = Math.min((time - start) / duration, 1);
          setValue(Math.round(progress * 78));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="border border-gold-600/35 bg-forest-950 p-7 text-sand-50 shadow-luxury">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
        Construction progress
      </p>
      <div className="mt-5 flex items-end gap-3">
        <span className="font-serif text-7xl leading-none">{value}</span>
        <span className="pb-2 font-serif text-3xl text-gold-300">%</span>
      </div>
      <div className="mt-6 h-2 bg-sand-50/12">
        <div
          className="h-full bg-gold-500 transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-5 text-sm leading-7 text-sand-100/72">
        Estimated presentation counter for the current development journey. Replace this value with the official project tracker when connected to the project CMS.
      </p>
    </div>
  );
}
