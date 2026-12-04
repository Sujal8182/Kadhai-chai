"use client";

import { MARQUEE_ITEMS } from "@/data/menu";

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-20 bg-milk-ginger border-y border-tea-ink/10 py-5 overflow-hidden">
      <div className="marquee-track flex items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display italic text-xl sm:text-2xl text-kulhad whitespace-nowrap">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-cardamom/70 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
