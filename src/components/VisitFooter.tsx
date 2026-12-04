"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

export default function VisitFooter() {
  return (
    <footer
      id="visit"
      className="relative z-20 bg-tea-dark text-milk-cream pt-20 sm:pt-24 pb-12 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle warm radial glow matching Option A (no expensive blur filter) */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,90,50,0.22)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative">
        {/* Top CTA Band (No booking form — direct walk-in & WhatsApp) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-milk-cream/15"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-kulhad-soft mb-3">
              No Reservations Needed · Walk Right In
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] leading-[1.04]">
              Pull up a stool. The kettle is{" "}
              <span className="italic text-turmeric">always on.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/919586659364?text=Hi%20Kadak%20Chai!%20I%20would%20like%20to%20order%20chai%20and%20snacks."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-kulhad hover:bg-kulhad-deep text-milk-cream text-sm font-medium transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ping on WhatsApp</span>
            </a>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-milk-cream/25 hover:border-milk-cream text-milk-cream text-sm font-medium transition-colors"
            >
              Back to Menu
            </a>
          </div>
        </motion.div>

        {/* 3 Info Cards (Location, Hours, Direct Contact) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 border-b border-milk-cream/15">
          <div className="p-6 rounded-2xl bg-milk-cream/5 border border-milk-cream/10">
            <div className="flex items-center gap-2.5 text-turmeric font-mono text-xs uppercase tracking-[0.18em] mb-3">
              <MapPin className="w-4 h-4" />
              <span>Location (Test Preview)</span>
            </div>
            <p className="text-milk-cream/90 text-sm leading-relaxed">
              Corner Tapri Lane, Near Main Bazaar Square · Update with your real street address when live.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-milk-cream/5 border border-milk-cream/10">
            <div className="flex items-center gap-2.5 text-turmeric font-mono text-xs uppercase tracking-[0.18em] mb-3">
              <Clock className="w-4 h-4" />
              <span>Kettle Hours</span>
            </div>
            <p className="text-milk-cream/90 text-sm leading-relaxed">
              Open All 7 Days · 7:00 AM – 11:00 PM
              <br />
              Fresh morning poha &amp; late-evening cutting chai.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-milk-cream/5 border border-milk-cream/10">
            <div className="flex items-center gap-2.5 text-turmeric font-mono text-xs uppercase tracking-[0.18em] mb-3">
              <Phone className="w-4 h-4" />
              <span>Quick Connect</span>
            </div>
            <p className="text-milk-cream/90 text-sm leading-relaxed">
              Takeaway &amp; Bulk Office Chai Kettles
              <br />
              <a
                href="tel:+919586659364"
                className="font-mono text-kulhad-soft hover:text-milk-cream transition-colors"
              >
                +91 95866 59364
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-milk-cream/60 font-mono">
          <p>© 2026 Kadak Chai · Single-Page Test Build</p>
          <p>Pure Vegetarian · Freshly Brewed Daily</p>
        </div>
      </div>
    </footer>
  );
}
