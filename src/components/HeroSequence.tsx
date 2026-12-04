"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

/**
 * Capsul'in-inspired 2.5D Depth-Sandwich Starting Point for Kadak Chai:
 * - Back layer (z-0): "Chai." contour typography + misty Assam tea-garden hills
 * - Middle layer (z-10): 2.5D Clay Kulhad with rising steam that tilts, glides down on scroll,
 *   and morphs into a crisp ink-sketch wireframe kulhad after crossing the torn-paper edge
 * - Front layer (z-20): "Kadak" contour typography + multi-depth blurred/sharp floating spices
 *   & tea leaves + animated multi-ring EXPLORE button
 */
export default function HeroSequence() {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Pointer 2.5D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothTiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 20,
  });
  const smoothTiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 20,
  });

  const { scrollYProgress } = useScroll({
    target: sequenceRef,
    offset: ["start start", "end end"],
  });

  // Hero text splits apart vertically as user scrolls
  const kadakY = useTransform(scrollYProgress, [0, 0.4], [0, -140]);
  const chaiY = useTransform(scrollYProgress, [0, 0.4], [0, -70]);
  const titleOpacity = useTransform(scrollYProgress, [0.18, 0.42], [1, 0]);
  const leavesOpacity = useTransform(scrollYProgress, [0.3, 0.48], [1, 0]);

  // 2.5D Kulhad transforms across the 3-stage opening arc
  const kulhadY = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], [-12, 95, 225, 290]);
  const kulhadRotate = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [-12, 4, 16, -6]);
  const kulhadScale = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [1, 1.06, 0.86, 0.78]);

  // Solid clay fades into crisp ink-sketch wireframe kulhad after torn-paper edge
  const solidKulhadOpacity = useTransform(scrollYProgress, [0.44, 0.62], [1, 0]);
  const wireframeKulhadOpacity = useTransform(scrollYProgress, [0.48, 0.68, 0.92, 1], [0, 0.95, 0.85, 0]);

  // Parallax hills & clouds
  const hillBackY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);
  const hillMidY = useTransform(scrollYProgress, [0, 0.6], [0, -130]);
  const hillFrontY = useTransform(scrollYProgress, [0, 0.6], [0, -210]);
  const steamCloudsY = useTransform(scrollYProgress, [0.2, 0.7], [160, -220]);
  const steamCloudsOpacity = useTransform(scrollYProgress, [0.18, 0.42, 0.65], [0, 0.92, 0.15]);

  // Floating spices & tea leaves at 3 parallax speeds
  const leafFastY = useTransform(scrollYProgress, [0, 0.5], [0, -240]);
  const leafMidY = useTransform(scrollYProgress, [0, 0.5], [0, -140]);
  const leafSlowY = useTransform(scrollYProgress, [0, 0.5], [0, -70]);

  // Story intro text reveal in the torn-paper section
  const introTextOpacity = useTransform(scrollYProgress, [0.58, 0.76], [0, 1]);
  const introTextY = useTransform(scrollYProgress, [0.58, 0.78], [40, 0]);

  useEffect(() => {
    setMounted(true);

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 45;
      setHasScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={sequenceRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[175vh] sm:h-[215vh] w-full"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden chai-hero-sky">
        {/* LAYER 0 (Back): Misty Layered Assam Hills + Bottom Word "Chai." */}
        <div className="absolute inset-0 z-0 pointer-events-none flex flex-col items-center justify-center">
          {/* Misty tea-garden hills */}
          <motion.svg
            style={mounted ? { y: hillBackY } : undefined}
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="absolute bottom-[18vh] w-[110%] h-[34vh] opacity-45"
          >
            <path
              d="M0,260 C220,160 410,290 680,190 C940,95 1190,235 1440,140 L1440,420 L0,420 Z"
              fill="#8C715D"
            />
          </motion.svg>

          <motion.svg
            style={mounted ? { y: hillMidY } : undefined}
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="absolute bottom-[8vh] w-[110%] h-[32vh] opacity-65"
          >
            <path
              d="M0,210 C280,290 520,130 820,210 C1060,275 1260,150 1440,205 L1440,420 L0,420 Z"
              fill="#5E4335"
            />
          </motion.svg>

          <motion.svg
            style={mounted ? { y: hillFrontY } : undefined}
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="absolute -bottom-10 w-[112%] h-[30vh]"
          >
            <path
              d="M0,180 C240,120 490,260 760,185 C1040,108 1240,240 1440,165 L1440,420 L0,420 Z"
              fill="#2B1B14"
            />
          </motion.svg>

          {/* Bottom half of depth sandwich: "Chai." */}
          <div className="translate-y-[10.5vw] sm:translate-y-[8vw] lg:translate-y-[96px] select-none">
            <motion.div
              style={mounted ? { y: chaiY, opacity: titleOpacity } : undefined}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="will-change-transform"
            >
              <span className="block font-display font-bold tracking-[-0.04em] leading-[0.86] text-[22vw] sm:text-[15.5vw] lg:text-[12.25rem] contour-text-back">
                Chai.
              </span>
            </motion.div>
          </div>
        </div>

        {/* LAYER 1 (Middle): 2.5D Terracotta Kulhad -> Wireframe Sketch Morph */}
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center [perspective:1100px]">
          <motion.div
            style={
              mounted
                ? {
                    y: kulhadY,
                    rotate: kulhadRotate,
                    scale: kulhadScale,
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                  }
                : undefined
            }
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-[220px] h-[260px] sm:w-[270px] sm:h-[315px] -translate-y-4 will-change-transform"
          >
              {/* Warm steam wisps rising from the kulhad */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-24 pointer-events-none">
                <svg viewBox="0 0 120 100" fill="none" className="w-full h-full">
                  <path
                    d="M38 90 C32 68 48 54 40 30 C35 16 44 8 44 8"
                    stroke="#FAF4EA"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="steam-wisp-1"
                  />
                  <path
                    d="M62 94 C70 70 52 52 64 26 C69 14 60 6 60 6"
                    stroke="#FAF4EA"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="steam-wisp-2"
                  />
                  <path
                    d="M82 88 C76 66 90 52 80 28"
                    stroke="#FAF4EA"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="steam-wisp-3"
                  />
                </svg>
              </div>

              {/* Solid 2.5D Shaded Clay Kulhad SVG */}
              <motion.svg
                style={mounted ? { opacity: solidKulhadOpacity } : { opacity: 1 }}
                viewBox="0 0 280 320"
                fill="none"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient id="clayBody" x1="30" y1="65" x2="250" y2="275" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DF7A52" />
                    <stop offset="38%" stopColor="#C85A32" />
                    <stop offset="80%" stopColor="#9A3E1E" />
                    <stop offset="100%" stopColor="#6D2812" />
                  </linearGradient>
                  <linearGradient id="clayRim" x1="36" y1="55" x2="244" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EC9B79" />
                    <stop offset="50%" stopColor="#C85A32" />
                    <stop offset="100%" stopColor="#863317" />
                  </linearGradient>
                  <radialGradient id="chaiSurface" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#E6B47B" />
                    <stop offset="55%" stopColor="#C57D43" />
                    <stop offset="100%" stopColor="#7C401E" />
                  </radialGradient>
                </defs>

                {/* Base shadow */}
                <ellipse cx="140" cy="288" rx="68" ry="14" fill="rgba(31,20,15,0.28)" />

                {/* Kulhad tapered clay body */}
                <path
                  d="M44 80 L76 266 C79 282 106 292 140 292 C174 292 201 282 204 266 L236 80 Z"
                  fill="url(#clayBody)"
                />

                {/* Topographic hand-thrown clay ridges & contour lines */}
                <path
                  d="M52 126 C95 142 185 142 228 126"
                  stroke="rgba(250,244,234,0.28)"
                  strokeWidth="1.6"
                  fill="none"
                />
                <path
                  d="M58 156 C100 173 180 173 222 156"
                  stroke="rgba(250,244,234,0.24)"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M64 188 C104 204 176 204 216 188"
                  stroke="rgba(250,244,234,0.22)"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M69 218 C106 232 174 232 211 218"
                  stroke="rgba(250,244,234,0.2)"
                  strokeWidth="1.3"
                  fill="none"
                />
                <path
                  d="M73 246 C108 258 172 258 207 246"
                  stroke="rgba(31,20,15,0.25)"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Left warm rim highlight */}
                <path
                  d="M54 96 L80 260"
                  stroke="rgba(255,235,214,0.28)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Outer rim ellipse */}
                <ellipse cx="140" cy="80" rx="98" ry="26" fill="url(#clayRim)" />
                {/* Inner cup hollow */}
                <ellipse cx="140" cy="81" rx="87" ry="20" fill="#4E2514" />
                {/* Hot masala chai liquid + crema */}
                <ellipse cx="140" cy="84" rx="82" ry="16" fill="url(#chaiSurface)" />
                {/* Cardamom swirl highlight on chai */}
                <path
                  d="M96 84 C118 76 154 78 176 86"
                  stroke="rgba(255,244,228,0.45)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <ellipse cx="136" cy="82" rx="4.5" ry="2.2" fill="#5F6F52" />
              </motion.svg>

              {/* Wireframe / Ink-Sketch Kulhad (revealed after torn-paper edge) */}
              <motion.svg
                style={mounted ? { opacity: wireframeKulhadOpacity } : { opacity: 0 }}
                viewBox="0 0 280 320"
                fill="none"
                className="absolute inset-0 w-full h-full"
              >
                <path
                  d="M44 80 L76 266 C79 282 106 292 140 292 C174 292 201 282 204 266 L236 80"
                  stroke="#1F140F"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <ellipse cx="140" cy="80" rx="98" ry="26" stroke="#1F140F" strokeWidth="1.7" />
                <ellipse cx="140" cy="81" rx="86" ry="19" stroke="#C85A32" strokeWidth="1.3" strokeDasharray="5 4" />
                <path d="M52 126 C95 142 185 142 228 126" stroke="#1F140F" strokeWidth="1.1" strokeOpacity="0.55" />
                <path d="M58 160 C100 176 180 176 222 160" stroke="#1F140F" strokeWidth="1.1" strokeOpacity="0.45" />
                <path d="M65 196 C104 211 176 211 215 196" stroke="#1F140F" strokeWidth="1.1" strokeOpacity="0.4" />
                <path d="M71 232 C106 245 174 245 209 232" stroke="#1F140F" strokeWidth="1.1" strokeOpacity="0.35" />
              </motion.svg>
            </motion.div>
          </div>

          {/* LAYER 2 (Front): "Kadak" Title + Multi-Depth Spices & Tea Leaves + Discover Ring */}
          <div className="relative z-20 h-full w-full flex flex-col items-center justify-center px-6">
            {/* Top half of depth sandwich: "Kadak" sits IN FRONT of the kulhad */}
            <div className="-translate-y-[11.5vw] sm:-translate-y-[9vw] lg:-translate-y-[104px] select-none pointer-events-none">
              <motion.div
                style={mounted ? { y: kadakY, opacity: titleOpacity } : undefined}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="will-change-transform"
              >
                <span className="block font-display font-bold tracking-[-0.04em] leading-[0.86] text-[21vw] sm:text-[15vw] lg:text-[12rem] contour-text">
                  Kadak
                </span>
              </motion.div>
            </div>

            {/* Subtitle & Animated Multi-Ring CTA (fades out once scrolling begins) */}
            <motion.div
              animate={{
                opacity: hasScrolled ? 0 : 1,
                y: hasScrolled ? 16 : 0,
              }}
              transition={{ duration: 0.35 }}
              className={`absolute bottom-10 sm:bottom-12 inset-x-0 flex flex-col items-center gap-6 px-4 ${
                hasScrolled ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-milk-cream/95 text-center bg-tea-dark/70 px-4 py-1.5 rounded-full border border-milk-cream/15">
                Assam CTC &nbsp;•&nbsp; Hand-Pounded Spices &nbsp;•&nbsp; Clay Kulhad
              </p>

              {/* Organic Concentric Ring Discover Button (Capsul'in signature) */}
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative flex items-center justify-center w-24 h-24 rounded-full text-milk-cream hover:text-turmeric transition-colors"
              >
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  className="absolute inset-0 w-full h-full animate-spin-slow"
                >
                  <ellipse
                    cx="60"
                    cy="60"
                    rx="53"
                    ry="50"
                    stroke="rgba(250,244,234,0.75)"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="60"
                    cy="60"
                    rx="49"
                    ry="54"
                    transform="rotate(28 60 60)"
                    stroke="rgba(200,90,50,0.85)"
                    strokeWidth="1.2"
                  />
                </svg>
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  className="absolute inset-0 w-full h-full animate-spin-reverse"
                >
                  <ellipse
                    cx="60"
                    cy="60"
                    rx="46"
                    ry="50"
                    transform="rotate(-18 60 60)"
                    stroke="rgba(250,244,234,0.45)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 flex flex-col items-center gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                    Explore
                  </span>
                  <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </span>
              </a>
            </motion.div>

            {/* Floating Parallax Spices & Tea Leaves (3 depth planes) */}
            {/* Top-right sharp fresh tea leaf */}
            <motion.div
              style={mounted ? { y: leafMidY, opacity: leavesOpacity } : undefined}
              className="pointer-events-none absolute top-[22%] right-[8%] sm:right-[14%] w-16 sm:w-20 rotate-12 will-change-transform"
            >
              <svg viewBox="0 0 100 60" fill="none" className="w-full">
                <path
                  d="M6 34 C28 6 70 4 94 26 C72 52 32 54 6 34 Z"
                  fill="#5F6F52"
                />
                <path
                  d="M8 34 C38 28 66 26 92 26"
                  stroke="#8A9A7B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Bottom-left large foreground tea leaf */}
            <motion.div
              style={mounted ? { y: leafFastY, opacity: leavesOpacity } : undefined}
              className="pointer-events-none absolute bottom-[12%] left-[6%] sm:left-[12%] w-24 sm:w-36 -rotate-[28deg] opacity-75 will-change-transform"
            >
              <svg viewBox="0 0 100 60" fill="none" className="w-full">
                <path
                  d="M4 32 C30 4 74 6 96 28 C70 54 28 54 4 32 Z"
                  fill="#445439"
                />
              </svg>
            </motion.div>

            {/* Mid-left small distant green cardamom pod */}
            <motion.div
              style={mounted ? { y: leafSlowY, opacity: leavesOpacity } : undefined}
              className="pointer-events-none absolute top-[54%] left-[10%] sm:left-[18%] w-10 -rotate-12 opacity-85 will-change-transform"
            >
              <svg viewBox="0 0 60 40" fill="none" className="w-full">
                <ellipse cx="30" cy="20" rx="20" ry="11" fill="#7C8E6D" />
                <path d="M12 20 C24 14 36 14 48 20" stroke="#4D5B42" strokeWidth="1.5" />
              </svg>
            </motion.div>

            {/* Bottom-right star anise accent */}
            <motion.div
              style={mounted ? { y: leafMidY, opacity: leavesOpacity } : undefined}
              className="pointer-events-none hidden sm:block absolute bottom-[22%] right-[12%] w-14 rotate-45 opacity-80 will-change-transform"
            >
              <svg viewBox="0 0 80 80" fill="none" className="w-full">
                <path
                  d="M40 6 L47 28 L70 22 L53 40 L70 58 L47 52 L40 74 L33 52 L10 58 L27 40 L10 22 L33 28 Z"
                  fill="#6E3B26"
                />
                <circle cx="40" cy="40" r="6" fill="#9E5738" />
              </svg>
            </motion.div>
          </div>

          {/* Sweeping Warm Steam Mist Overlay during mid-scroll (soft radial feather, no blur filter) */}
          <motion.div
            style={mounted ? { y: steamCloudsY, opacity: steamCloudsOpacity } : { opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[120vh] z-[15] will-change-transform"
          >
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_30%_45%,rgba(250,244,234,0.8)_0%,transparent_62%),radial-gradient(ellipse_at_72%_60%,rgba(241,229,211,0.85)_0%,transparent_64%)]" />
          </motion.div>

          {/* Torn-Paper Edge + Story Intro Text Reveal (Final phase of the sticky opening) */}
          <motion.div
            style={mounted ? { opacity: introTextOpacity } : { opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[62vh] z-[5] paper-grain"
          >
            {/* Jagged Torn-Paper Top Edge SVG */}
            <svg
              viewBox="0 0 1440 90"
              preserveAspectRatio="none"
              className="w-full h-14 -translate-y-[98%] block"
            >
              <path
                d="M0,90 L0,48 L55,38 L108,58 L165,30 L225,52 L288,24 L350,55 L420,28 L490,48 L560,22 L630,54 L705,26 L775,50 L845,20 L915,48 L985,30 L1060,55 L1130,24 L1200,48 L1275,26 L1345,52 L1405,34 L1440,45 L1440,90 Z"
                fill="#FAF4EA"
              />
            </svg>

            <motion.div
              style={mounted ? { y: introTextY } : undefined}
              className="max-w-3xl mx-auto px-6 pt-2 sm:pt-4 text-center"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-kulhad mb-3">
                Zero Premix · 100% Real Brew
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-tea-ink leading-[1.2]">
                Single-estate Assam leaves, hand-pounded cardamom &amp; ginger, simmered slow and poured hot into baked clay kulhads.
              </h2>
            </motion.div>
          </motion.div>
        </div>
      </section>
  );
}
