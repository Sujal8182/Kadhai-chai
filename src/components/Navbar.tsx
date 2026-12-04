"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Our Brew", href: "#story" },
  { label: "Vibes", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 60;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.slice(1);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className={`pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full transition-colors duration-300 md:backdrop-blur-md border shadow-sm ${
            scrolled
              ? "bg-milk-cream/95 border-tea-ink/15 text-tea-ink"
              : "bg-tea-dark/90 border-milk-cream/20 text-milk-cream"
          }`}
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-kulhad text-milk-cream font-display italic font-semibold text-sm">
            K
          </span>
          <span className="font-display font-semibold tracking-tight text-sm sm:text-base">
            Kadak Chai
          </span>
        </a>

        {/* Centered Frosted Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full backdrop-blur-md border transition-colors duration-300 shadow-sm ${
            scrolled
              ? "bg-milk-cream/95 border-tea-ink/15"
              : "bg-tea-dark/80 border-milk-cream/20"
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-milk-cream"
                    : scrolled
                      ? "text-tea-ink/80 hover:text-tea-ink"
                      : "text-milk-cream/85 hover:text-milk-cream"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-kulhad -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Direct Drop By CTA */}
        <a
          href="#visit"
          onClick={(e) => scrollToSection(e, "#visit")}
          className={`pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.16em] border transition-colors duration-300 md:backdrop-blur-md ${
            scrolled
              ? "bg-tea-dark text-milk-cream border-tea-dark hover:bg-kulhad hover:border-kulhad"
              : "bg-milk-cream/95 text-tea-ink border-milk-cream hover:bg-kulhad hover:text-milk-cream hover:border-kulhad"
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Drop By</span>
        </a>
      </div>
    </motion.header>
  );
}
