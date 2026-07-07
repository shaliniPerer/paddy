"use client";

import { useState } from "react";
import { biodiversityGroups } from "@/lib/site-data";
import { IconByName } from "@/components/site/icon-map";
import { cn } from "@/lib/utils";

export function NatureMap() {
  const [active, setActive] = useState(0);
  const activeItem = biodiversityGroups[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      <div className="relative min-h-[560px] overflow-hidden border border-forest-900/12 bg-forest-950 p-6 text-sand-50 shadow-luxury">
        <div className="absolute inset-6 border border-gold-500/25" />
        <div className="absolute left-[13%] top-[16%] h-32 w-36 bg-earth-700/70" />
        <div className="absolute right-[13%] top-[12%] h-44 w-40 bg-forest-700/70" />
        <div className="absolute bottom-[13%] left-[10%] h-44 w-[45%] bg-forest-800/80" />
        <div className="absolute bottom-[18%] right-[10%] h-36 w-44 bg-gold-600/55" />
        <div className="absolute left-[30%] top-[34%] h-44 w-[40%] rounded-[999px] border border-sand-50/20 bg-sand-50/12" />
        <div className="absolute left-[36%] top-[43%] h-24 w-[28%] rounded-[999px] bg-sand-50/18" />
        <div className="relative z-10 flex h-full min-h-[512px] flex-col justify-between">
          <div>
            <p className="eyebrow text-gold-300">Interactive nature map</p>
            <h3 className="mt-4 max-w-md font-serif text-4xl leading-tight">
              A living estate of water, shade, food, and habitat.
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {biodiversityGroups.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "focus-ring flex min-h-20 flex-col items-start justify-between border p-3 text-left text-xs font-semibold uppercase tracking-[0.1em] transition",
                  active === index
                    ? "border-gold-400 bg-gold-300 text-forest-950"
                    : "border-sand-50/20 bg-sand-50/8 text-sand-50 hover:border-gold-300"
                )}
              >
                <IconByName name={item.icon} className="size-4" />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <article className="border border-forest-900/12 bg-sand-50 p-8 shadow-soft">
        <div className="grid size-14 place-items-center bg-gold-300/24 text-gold-700">
          <IconByName name={activeItem.icon} className="size-6" />
        </div>
        <h3 className="mt-7 font-serif text-4xl leading-tight text-forest-950">
          {activeItem.title}
        </h3>
        <p className="mt-5 text-base leading-8 text-earth-700">
          {activeItem.description}
        </p>
        <div className="mt-8 grid gap-3">
          {activeItem.examples.map((example) => (
            <div
              key={example}
              className="border-l border-gold-600 bg-forest-900/5 px-4 py-3 text-sm font-semibold text-forest-950"
            >
              {example}
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
