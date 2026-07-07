"use client";

import Image from "next/image";
import { useState } from "react";
import { imageBank } from "@/lib/site-data";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);

  return (
    <div className="border border-forest-900/12 bg-sand-50 p-4 shadow-luxury">
      <div className="relative aspect-[16/10] overflow-hidden bg-forest-950">
        <Image
          src={imageBank.after}
          alt="Current Paddy's Paradise progress"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <Image
            src={imageBank.before}
            alt="Before restoration and development"
            fill
            sizes="100vw"
            className="max-w-none object-cover"
          />
        </div>
        <div
          className="absolute inset-y-0 w-px bg-sand-50"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-sand-50 bg-forest-950/80 text-xs font-bold uppercase tracking-[0.12em] text-gold-300 backdrop-blur">
            Drag
          </span>
        </div>
        <div className="absolute left-5 top-5 bg-forest-950/75 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-sand-50">
          Before
        </div>
        <div className="absolute right-5 top-5 bg-forest-950/75 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-sand-50">
          After
        </div>
      </div>
      <label className="mt-4 block text-xs font-bold uppercase tracking-[0.16em] text-earth-700">
        Compare restoration progress
        <input
          aria-label="Compare before and after images"
          type="range"
          min="8"
          max="92"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="mt-3 block w-full accent-gold-600"
        />
      </label>
    </div>
  );
}
