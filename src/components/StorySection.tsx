"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";

const PILLARS = [
  "Double-boiled Assam CTC & whole-milk simmer — zero tea bags or premix powders.",
  "Whole green cardamom, fresh grated ginger & crushed black pepper pounded daily.",
  "Served steaming in earth-baked clay kulhads alongside crisp small-batch snacks.",
];

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backPhotoY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const frontPhotoY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative z-20 bg-milk-ginger py-24 sm:py-32 px-4 sm:px-8 border-y border-tea-ink/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Overlapping Parallax Collage + Rotating Stamp */}
        <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[520px] flex items-center justify-center">
          <motion.div
            style={mounted ? { y: backPhotoY } : undefined}
            className="relative w-[74%] h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border border-tea-ink/10 mr-auto"
          >
            <Image
              src="/images/chai-pour.jpg"
              alt="Fresh masala chai pouring into terracotta kulhad"
              fill
              sizes="(max-width: 1024px) 74vw, 460px"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            style={mounted ? { y: frontPhotoY } : undefined}
            className="absolute right-0 bottom-0 w-[58%] h-[250px] sm:h-[290px] rounded-3xl overflow-hidden shadow-2xl border-4 border-milk-cream"
          >
            <Image
              src="/images/snacks-spread.jpg"
              alt="Bun maska, crispy samosas and cutting chai"
              fill
              sizes="(max-width: 1024px) 58vw, 360px"
              className="object-cover"
            />
          </motion.div>

          {/* Rotating Circular Terracotta Stamp */}
          <div className="absolute left-[46%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-kulhad text-milk-cream shadow-xl flex flex-col items-center justify-center text-center p-3 border-2 border-milk-cream/70">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full animate-spin-slow"
            >
              <defs>
                <path
                  id="stampCircle"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#FAF4EA"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="2.8"
              >
                <textPath href="#stampCircle">
                  REAL SPICES • ZERO PREMIX • KADAK CHAI •
                </textPath>
              </text>
            </svg>
            <span className="font-display italic text-xl sm:text-2xl font-semibold leading-none">
              100%
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] mt-1">
              Fresh Brew
            </span>
          </div>
        </div>

        {/* Right: Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-kulhad mb-4 flex items-center gap-2">
            <span className="w-6 h-px bg-kulhad" />
            The Brew Ritual
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-tea-ink mb-6">
            A kettle that takes its time. A snack made for{" "}
            <span className="italic text-kulhad">dipping.</span>
          </h2>
          <p className="text-tea-muted text-base leading-relaxed mb-4">
            Great chai cannot be rushed out of a vending machine. At Kadak Chai, every batch begins with crushed green cardamom, fiery farm ginger, and rich Assam tea leaves boiled to a deep terracotta amber.
          </p>
          <p className="text-tea-muted text-base leading-relaxed mb-8">
            Pair your kulhad with a warm butter-slathered bun maska or hot flaky samosas—built for morning wake-ups, monsoon evenings, and unhurried conversations.
          </p>

          <ul className="space-y-3.5 border-t border-tea-ink/10 pt-6">
            {PILLARS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-tea-ink">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-cardamom/15 text-cardamom flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
