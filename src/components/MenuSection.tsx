"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Sparkles, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from "@/data/menu";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Hot Chai");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDish(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="menu" className="relative paper-grain py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-kulhad mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-kulhad" />
              Freshly Brewed &amp; Fried
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] leading-[1.02] text-tea-ink">
              The daily <span className="italic text-kulhad">kettle &amp; tawa</span> menu.
            </h2>
          </div>
          <p className="text-tea-muted max-w-md text-sm sm:text-base leading-relaxed">
            Every cup is brewed fresh from Assam CTC and hand-pounded spices—paired with crisp small-batch snacks and warm Irani buns.
          </p>
        </motion.div>

        {/* Animated Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-milk-cream"
                    : "text-tea-ink/75 hover:text-tea-ink bg-milk-ginger/70 border border-tea-ink/10"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-tea-dark -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Card Grid */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.03 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedDish(item)}
                className="group cursor-pointer rounded-3xl bg-milk-ginger/65 border border-tea-ink/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-kulhad/35 transition-all duration-300 flex flex-col"
              >
                {/* Studio Photo Container */}
                <div className="relative h-60 w-full bg-milk-ginger overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Floating Price Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-milk-cream/92 backdrop-blur-sm border border-tea-ink/10 font-mono text-xs font-medium text-tea-ink">
                    ₹{item.price}
                  </div>
                  {item.bestseller && (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-kulhad text-milk-cream font-mono text-[10px] uppercase tracking-[0.16em]">
                      <Sparkles className="w-3 h-3" />
                      Bestseller
                    </div>
                  )}
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4 bg-milk-cream/85">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display text-xl font-medium text-tea-ink group-hover:text-kulhad transition-colors">
                        {item.name}
                      </h3>
                      <span className="veg-mark mt-1" title="100% Pure Vegetarian" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-cardamom mb-2.5">
                      {item.tagline}
                    </p>
                    <p className="text-sm text-tea-muted line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-tea-ink/10 flex items-center justify-between text-xs font-mono text-tea-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-kulhad" />
                      {item.spiceLevel}
                    </span>
                    <span className="text-kulhad group-hover:translate-x-1 transition-transform">
                      View note →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dish Quick-View Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-[80] bg-tea-dark/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl bg-milk-cream border border-tea-ink/15 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close dish details"
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-milk-cream/95 border border-tea-ink/15 flex items-center justify-center text-tea-ink hover:bg-kulhad hover:text-milk-cream transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-64 w-full bg-milk-ginger overflow-hidden">
                <Image
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-kulhad">
                    {selectedDish.category}
                  </span>
                  <span className="font-mono text-base font-semibold text-tea-ink">
                    ₹{selectedDish.price}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <h3
                    id="dish-modal-title"
                    className="font-display text-2xl sm:text-3xl font-medium text-tea-ink"
                  >
                    {selectedDish.name}
                  </h3>
                  <span className="veg-mark" />
                </div>

                <p className="text-tea-muted text-sm sm:text-base leading-relaxed mb-6">
                  {selectedDish.description}
                </p>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-milk-ginger/80 border border-tea-ink/10 font-mono text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-tea-muted mb-1">
                      Flavor Profile
                    </span>
                    <span className="text-tea-ink font-medium">
                      {selectedDish.spiceLevel}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-tea-muted mb-1">
                      Kitchen Note
                    </span>
                    <span className="text-tea-ink font-medium">
                      {selectedDish.prepNote}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
