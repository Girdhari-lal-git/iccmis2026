"use client";
import { motion } from "framer-motion";
import React from "react";
import Link from "next/link";
import { GiArtificialIntelligence } from "react-icons/gi";
import { FaRobot, FaCalculator, FaNetworkWired } from "react-icons/fa";

// Alternate teal / purple accent per card
const TEAL = "#ABC4FF";
const PURPLE = "#DDF344";

const features = [
  {
    title: "Track 1: Advanced Computational Mathematical Methods",
    description:
      "Numerical methods for engineering, discrete mathematics, computational algebra, quantum computing, fuzzy sets, and evolutionary computations.",
    icon: <FaCalculator className="h-6 w-6" />,
    accent: TEAL,
  },
  {
    title: "Track 2: Mathematical Modelling for Sustainable Systems",
    description:
      "Climate change simulations, sustainable resource optimization, smart cities, urban systems, smart manufacturing, and stochastic modelling.",
    icon: <GiArtificialIntelligence className="h-6 w-6" />,
    accent: PURPLE,
  },
  {
    title: "Track 3: Applied Mathematics for Engineering & Smart Systems",
    description:
      "Computational fluid dynamics, logistics optimization, smart transportation, network scheduling, renewable energy, and digital twin simulation.",
    icon: <FaNetworkWired className="h-6 w-6" />,
    accent: TEAL,
  },
  {
    title: "Track 4: Mathematics for Intelligent Technologies & Smart Systems",
    description:
      "Nanotechnology, Internet of Things (IoT), real-time automation, quantum AI, image processing, FinTech analytics, and autonomous systems.",
    icon: <FaRobot className="h-6 w-6" />,
    accent: PURPLE,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function BentoGridSection() {
  return (
    <section
      className="relative w-full py-10 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FDFDF6 0%, #FDFDF6 40%, #ffffff 100%)" }}
    >
      {/* Faint navy grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(72,73,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(72,73,248,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* Glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-1/3 h-64 w-64 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #c7e9fb, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #ddd6fe, transparent 70%)" }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">

        {/* ── Section header ── */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-4"
            style={{
              background: "linear-gradient(135deg, rgba(72,73,248,0.07), rgba(171,196,255,0.1))",
              border: "1px solid rgba(72,73,248,0.18)",
              color: "#4849F8",
            }}
          >
            Conference Tracks
          </span>

          <h2
            className="font-bold leading-tight mt-3"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              background: "linear-gradient(135deg, #0A0D3A 30%, #0038c8 70%, #ABC4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            Tracks @ ICCMIS-2026
          </h2>

          <p
            className="mt-4 mx-auto text-base sm:text-lg"
            style={{ color: "#090B26", opacity: 0.6, maxWidth: "38rem", lineHeight: 1.75 }}
          >
            Explore the key research areas and tracks covered at the 1st International Conference on Computational Mathematics and Intelligent Systems.
          </p>

          <div
            className="mx-auto mt-5 h-px w-20"
            style={{ background: "linear-gradient(90deg, #ABC4FF, #DDF344)" }}
          />
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
              className="group relative flex flex-col gap-4 p-6 rounded-2xl bg-white transition-all duration-200"
              style={{
                border: "1px solid rgba(72,73,248,0.09)",
                boxShadow: "0 2px 18px rgba(72,73,248,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = `1px solid ${f.accent}55`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 28px ${f.accent}22`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(72,73,248,0.09)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 18px rgba(72,73,248,0.07)";
              }}
            >
              {/* Subtle top accent line */}
              <div
                className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
              />

              {/* Icon + title row */}
              <div className="flex items-center gap-3">
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${f.accent}15`,
                    border: `1px solid ${f.accent}30`,
                    color: f.accent,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  className="font-bold text-base leading-snug"
                  style={{ color: "#0A0D3A" }}
                >
                  {f.title}
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-grow text-justify"
                style={{ color: "#090B26", opacity: 0.65 }}
              >
                {f.description}
              </p>

              {/* Bottom accent dot */}
              <div className="flex items-center gap-1.5 mt-auto pt-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: f.accent }}
                />
                <span
                  className="text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: f.accent }}
                >
                  ICCMIS-2026
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/callforpaper"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] hover:shadow-lg active:scale-95"
            style={{
              background: "#ABC4FF",
              color: "white",
              boxShadow: "0 4px 18px rgba(171,196,255,0.25)",
            }}
          >
            View Call for Papers
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}