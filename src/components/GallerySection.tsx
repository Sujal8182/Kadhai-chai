"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_SHOTS } from "@/data/menu";

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_SHOTS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="relative paper-grain py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-kulhad mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-kulhad" />
              Tapri Vibes &amp; Plates
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-tea-ink">
              Warm cups, crisp <span className="italic text-kulhad">moments.</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-tea-muted">
            Click any frame to zoom
          </p>
        </motion.div>

        {/* Staggered Asymmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_SHOTS.map((shot, idx) => (
            <motion.figure
              key={shot.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setLightboxIndex(idx)}
              className={`group relative cursor-pointer rounded-3xl overflow-hidden border border-tea-ink/10 bg-milk-ginger ${
                idx === 0 ? "sm:col-span-2 lg:col-span-2 h-80 sm:h-96" : "h-80 sm:h-96"
              }`}
            >
              <Image
                src={shot.src}
                alt={shot.title}
                fill
                sizes={idx === 0 ? "(max-width: 640px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw"}
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tea-dark/90 via-tea-dark/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute bottom-5 left-5 right-5 text-milk-cream">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-turmeric mb-1">
                  Captured
                </span>
                <h3 className="font-display text-xl font-medium">{shot.title}</h3>
                <p className="text-xs text-milk-cream/85 mt-0.5 line-clamp-1">
                  {shot.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_SHOTS[lightboxIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] bg-tea-dark/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              className="fixed top-5 right-5 z-[90] w-11 h-11 rounded-full bg-milk-cream text-tea-ink hover:bg-kulhad hover:text-milk-cream flex items-center justify-center transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length
                );
              }}
              className="hidden sm:flex absolute left-6 w-11 h-11 rounded-full bg-milk-cream/15 text-milk-cream hover:bg-kulhad items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-3xl overflow-hidden bg-tea-ink border border-milk-cream/15 shadow-2xl"
            >
              <div className="relative w-full h-[55vh] sm:h-[65vh] bg-tea-dark">
                <Image
                  src={GALLERY_SHOTS[lightboxIndex].src}
                  alt={GALLERY_SHOTS[lightboxIndex].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4 text-milk-cream">
                <div>
                  <h4 className="font-display text-xl">
                    {GALLERY_SHOTS[lightboxIndex].title}
                  </h4>
                  <p className="text-xs text-milk-cream/75 mt-1">
                    {GALLERY_SHOTS[lightboxIndex].caption}
                  </p>
                </div>
                <span className="font-mono text-xs text-turmeric whitespace-nowrap">
                  {lightboxIndex + 1} / {GALLERY_SHOTS.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % GALLERY_SHOTS.length);
              }}
              className="hidden sm:flex absolute right-6 w-11 h-11 rounded-full bg-milk-cream/15 text-milk-cream hover:bg-kulhad items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
