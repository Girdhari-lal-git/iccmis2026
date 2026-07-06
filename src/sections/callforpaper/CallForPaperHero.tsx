"use client";
import { motion } from "framer-motion";

export const CallForPaperHero = () => {
  return (
    <section
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{
        minHeight: "52vh",
        background: "linear-gradient(135deg, #4849F8 0%, #7688fa 50%, #ABC4FF 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(171,196,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(171,196,255,1) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full opacity-[0.12]"
        style={{ background: "radial-gradient(circle, #ABC4FF, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-52 w-52 rounded-full opacity-[0.10]"
        style={{ background: "radial-gradient(circle, #DDF344, transparent 70%)" }}
      />

      {/* Top accent line — matches navbar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(171,196,255,0.6), rgba(221,243,68,0.5), transparent)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4 py-20 sm:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }}
          className="flex flex-col items-center gap-5"
        >
          {/* Badge */}
          <motion.span
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase"
            style={{
              background: "linear-gradient(135deg, rgba(171,196,255,0.18), rgba(221,243,68,0.18))",
              border: "1px solid rgba(171,196,255,0.4)",
              color: "#ABC4FF",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ABC4FF]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 35%, #ABC4FF 65%, #DDF344 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
              maxWidth: "44rem",
            }}
          >
            Call for Papers
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;Submit your research and contribute to the future of computational mathematics and intelligent systems&rdquo;
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="flex flex-wrap gap-3 justify-center"
          >
            <a
              href="https://cmt3.research.microsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] hover:shadow-xl active:scale-95"
              style={{
                background: "#ABC4FF",
                color: "white",
                boxShadow: "0 4px 20px rgba(171,196,255,0.3)",
              }}
            >
              Submit via CMT
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            {/* <a
              href="#guidelines"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:bg-white/15"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.88)",
              }}
            >
              View Guidelines
            </a> */}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade into content section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }}
      />
    </section>
  );
};
