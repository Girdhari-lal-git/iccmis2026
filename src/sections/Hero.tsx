"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const logoPath = "/assets/pics/logo-ici.png";

const carouselImages = [
  { src: "/assets/copics/conf1.JPG", alt: "ICCMIS-2026 Conference" },
  { src: "/assets/copics/conf2.JPG", alt: "ICCMIS-2026 Keynote" },
  { src: "/assets/copics/conf3.JPG", alt: "ICCMIS-2026 Session" },
  { src: "/assets/copics/conf4.JPG", alt: "ICCMIS-2026 Networking" },
  { src: "/assets/copics/conf5.JPG", alt: "ICCMIS-2026 Panel" },
  { src: "/assets/copics/conf6.JPG", alt: "ICCMIS-2026 Workshop" },
  { src: "/assets/copics/conf7.JPG", alt: "ICCMIS-2026 Exhibition" },
  { src: "/assets/copics/conf8.JPG", alt: "ICCMIS-2026 Awards" },
];

const stats = [
  { value: "300+", label: "Submissions" },
  { value: "20+", label: "Countries" },
  { value: "Scopus", label: "Indexed" },
  { value: "Springer", label: "Proceedings" },
];

export const Hero = () => {
  const heroRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[calc(100vh-74px)] lg:min-h-[calc(100vh-91px)] flex items-center justify-center overflow-hidden py-12 lg:py-16"
      aria-label="Hero"
    >
      {/* ── BACKGROUND: full-bleed slideshow with neutral dark overlay ── */}
      <div
        className="absolute inset-0 z-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <Image
              src={carouselImages[current].src}
              alt={carouselImages[current].alt}
              fill
              priority={current === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Multi-layer dark overlay for legibility (neutral charcoal/black instead of dark blue) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(11,15,25,0.96) 0%, rgba(11,15,25,0.75) 35%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.20) 100%)",
          }}
        />
        {/* Side vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(5,7,12,0.6) 100%)",
          }}
        />
      </div>

      {/* ── BENTO GRID CONTAINER OVERLAY ── */}
      <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 md:px-8 flex flex-col items-center">
        <div className="w-full grid grid-cols-12 gap-[1px] bg-brand-neon/20 border border-brand-neon/20 rounded-3xl overflow-hidden backdrop-blur-md shadow-2xl">
          
          {/* Left Block (Text Content, CTAs) */}
          <motion.div
            className="col-span-12 lg:col-span-8 p-6 sm:p-10 md:p-12 flex flex-col justify-center bg-brand-dark/40"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
            }}
          >
            {/* Edition badge */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="inline-flex items-center flex-wrap gap-2 mb-5 self-start"
            >
              <span
                className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase"
                style={{
                  background: "linear-gradient(135deg, rgba(171,196,255,0.3), rgba(221,243,68,0.3))",
                  border: "1px solid rgba(171,196,255,0.4)",
                  color: "#ABC4FF",
                }}
              >
                1st Edition · 30–31 October 2026
              </span>
            </motion.div>

            {/* Conference acronym — large display type */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="font-bold leading-none tracking-tight mb-4 text-left"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                background: "linear-gradient(135deg, #ffffff 30%, #ABC4FF 65%, #DDF344 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.02em",
              }}
            >
              ICCMIS-2026
            </motion.div>

            {/* Full conference name — semantic h1 */}
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="font-semibold leading-snug mb-4 text-left"
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                color: "rgba(255,255,255,0.85)",
                letterSpacing: "0.01em",
              }}
            >
              1<sup>st</sup> International Conference on Computational Mathematics and Intelligent Systems (Hybrid Mode)
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}
              className="italic text-xs sm:text-sm mb-7 text-left text-white/50 leading-relaxed"
            >
              &ldquo;Coming together is a beginning; keeping together is progress; working together is success.&rdquo;
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}
              className="flex flex-wrap gap-3 justify-start"
            >
              <a
                href="/registration"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm tracking-tight transition-all duration-200 hover:scale-[1.04] hover:shadow-xl active:scale-95"
                style={{
                  background: "#ABC4FF",
                  color: "white",
                  boxShadow: "0 4px 20px rgba(171,196,255,0.3)",
                }}
              >
                Register Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a
                href="/callforpaper"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Call for Papers
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Block (Location / Venue glassmorphic card) */}
          <div className="col-span-12 lg:col-span-4 p-6 sm:p-10 md:p-12 flex flex-col justify-between bg-brand-dark/25">
            <div>
              <span className="text-[10px] font-bold text-[#DDF344] uppercase tracking-[0.2em] block mb-2">Venue & Mode</span>
              <h3 className="text-xl font-bold text-white mb-4">Poornima Institute of Engineering & Technology</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                ISI-2, RIICO Institutional Area, Sitapura, Jaipur, Rajasthan, India.
              </p>
            </div>
            
            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] text-white/40 uppercase tracking-widest block mb-2">Conference Mode</span>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DDF344]" />
                Hybrid (Physical + Virtual)
              </div>
            </div>
          </div>

          {/* Bottom Stats Grid Cells (span 12) */}
          {stats.map((s) => (
            <div
              key={s.label}
              className="col-span-6 lg:col-span-3 flex flex-col items-center justify-center p-6 bg-brand-dark/50 group transition-all duration-300 hover:bg-white/5"
            >
              <span className="font-extrabold text-2xl tracking-tight transition-transform duration-300 group-hover:scale-105" style={{ color: "#ABC4FF" }}>
                {s.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] mt-1 text-white/40 group-hover:text-white/60 transition-colors">
                {s.label}
              </span>
            </div>
          ))}
          
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1"
        animate={{ y: [0, 6, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[9px] tracking-[0.2em] uppercase text-white/45">Scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
};
