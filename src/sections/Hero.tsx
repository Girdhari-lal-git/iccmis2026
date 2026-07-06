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
      className="relative w-full min-h-[calc(100vh-74px)] lg:min-h-[calc(100vh-91px)] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* ── BACKGROUND: full-bleed slideshow ── */}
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

        {/* Multi-layer dark overlay for legibility */}
        {/* Bottom-to-top heavy gradient so content at bottom is readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(7,9,36,0.96) 0%, rgba(10,13,58,0.80) 35%, rgba(0,20,80,0.40) 65%, rgba(0,0,0,0.25) 100%)",
          }}
        />
        {/* Side vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(0,6,28,0.6) 100%)",
          }}
        />
      </div>

      {/* ── FOREGROUND: conference content ── */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 flex items-center justify-center">
        <motion.div
          className="w-full p-6 sm:p-10 md:p-12 rounded-3xl flex flex-col items-center text-center"
          style={{
            background: "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(255, 255, 255, 0.10)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            boxShadow: "0 24px 50px rgba(0, 0, 0, 0.35)",
          }}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15, delayChildren: 0.15 } },
          }}
        >
          {/* Edition badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="inline-flex items-center justify-center flex-wrap gap-2 mb-5"
          >
            <span
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase"
              style={{
                background: "linear-gradient(135deg, rgba(171,196,255,0.4), rgba(221,243,68,0.4))",
                border: "1px solid rgba(171,196,255,0.4)",
                color: "#ABC4FF",
              }}
            >
              1st Edition · 30–31 October 2026
            </span>
            <span
              className="px-3 py-1.5 rounded-full text-xs font-semibold tracking-[0.15em] uppercase"
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Jaipur, India
            </span>
          </motion.div>

          {/* Conference acronym — large display type */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-none tracking-tight mb-4 text-center"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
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
            className="font-semibold leading-snug mb-4 mx-auto text-center"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.35rem)",
              color: "rgba(255,255,255,0.80)",
              maxWidth: "34rem",
              letterSpacing: "0.01em",
            }}
          >
            1<sup>st</sup> International Conference on Computational Mathematics and Intelligent Systems (Hybrid Mode)
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}
            className="italic text-sm sm:text-base mb-7 mx-auto text-center"
            style={{ color: "rgba(255,255,255,0.45)", maxWidth: "30rem", lineHeight: 1.65 }}
          >
            &ldquo;Coming together is a beginning; keeping together is progress; working together is success.&rdquo;
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}
            className="flex flex-wrap gap-3 justify-center mb-8"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm tracking-tight transition-all duration-200 hover:scale-[1.04] hover:bg-white/15 active:scale-95"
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

          {/* Stats strip */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="flex flex-wrap gap-px mx-auto justify-center"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "0.875rem",
              overflow: "hidden",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              maxWidth: "fit-content",
            }}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center px-5 py-3"
                style={{
                  borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                  minWidth: 82,
                }}
              >
                <span className="font-bold text-base" style={{ color: "#ABC4FF" }}>{s.value}</span>
                <span className="text-[10px] uppercase tracking-[0.14em] mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Slideshow controls (bottom-right) ── */}
      <div className="absolute bottom-6 right-6 sm:right-10 z-20 flex items-center gap-2">
        {carouselImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="transition-all duration-300 rounded-full"
            style={{
              width: i === current ? 24 : 7,
              height: 7,
              background: i === current
                ? "linear-gradient(90deg,#ABC4FF,#DDF344)"
                : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1"
        animate={{ y: [0, 6, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
};
