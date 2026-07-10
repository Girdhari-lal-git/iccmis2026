"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const pic3 = "/assets/copics/conf3.JPG";

const featureCards = [
  {
    id: 1,
    title: "Computational Mathematics",
    description:
      "Advancing research in numerical methods, scientific computing, optimization, and mathematical modelling.",
    icon: "cog",
    color: "#1E3A5F",
  },
  {
    id: 2,
    title: "Intelligent Systems",
    description:
      "Exploring developments in artificial intelligence, machine learning, data science, and emerging computational tech.",
    icon: "star",
    color: "#DDF344",
  },
  {
    id: 3,
    title: "Foster Collaboration",
    description:
      "Uniting mathematicians, computer scientists, and industry experts to address complex multidisciplinary problems.",
    icon: "spring",
    color: "#1E3A5F",
  },
  {
    id: 4,
    title: "Scopus Indexing",
    description:
      "Accepted and presented papers will be proposed for publication in Scopus Indexing.",
    icon: "tube",
    color: "#DDF344",
  },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
});

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const IntroductionSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-10 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 60%, #FDFDF6 100%)" }}
    >
      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,15,25,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(11,15,25,0.2) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full opacity-[0.18]"
        style={{ background: "radial-gradient(circle, #1a3050, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-60 w-60 rounded-full opacity-[0.14]"
        style={{ background: "radial-gradient(circle, #ddd6fe, transparent 70%)" }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">

        {/* ── Section header ── */}
        <motion.div
          className="text-center mb-14"
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Eyebrow label */}
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-5"
            style={{
              background: "linear-gradient(135deg, rgba(11,15,25,0.05), rgba(30,58,95,0.1))",
              border: "1px solid rgba(11,15,25,0.15)",
              color: "#0b0f19",
            }}
          >
            About the Conference
          </span>

          <h2
            className="font-bold leading-tight mt-3"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              background: "linear-gradient(135deg, #0b0f19 30%, #1e293b 70%, #1E3A5F 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            ICCMIS-2026
          </h2>

          <p
            className="mt-3 mx-auto text-base sm:text-lg"
            style={{ color: "#090B26", opacity: 0.65, maxWidth: "42rem", lineHeight: 1.7 }}
          >
            1st International Conference on Computational Mathematics and Intelligent Systems (Hybrid Mode)
          </p>

          {/* Gradient rule */}
          <div
            className="mx-auto mt-6 h-px w-24"
            style={{ background: "linear-gradient(90deg, #0b0f19, #1E3A5F)" }}
          />
        </motion.div>

        {/* ── Bento Grid Border Panel ── */}
        <div className="max-w-6xl mx-auto border border-brand-neon/15 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-brand-neon/15 shadow-xl shadow-brand-neon/5">
          {/* Welcome Text Block */}
          <motion.div
            className="col-span-1 md:col-span-2 lg:col-span-2 p-8 sm:p-10 lg:p-12 bg-white flex flex-col justify-between"
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div>
              <h3
                className="font-semibold mb-5 leading-snug"
                style={{
                  fontSize: "clamp(1.2rem, 2.2vw, 1.55rem)",
                  color: "#0b0f19",
                  letterSpacing: "0.01em",
                }}
              >
                Welcome to ICCMIS-2026
              </h3>

              <div className="text-sm leading-relaxed mb-8 space-y-4 text-justify" style={{ color: "#090B26", opacity: 0.72 }}>
                <p>
                  The Department of Applied Sciences, Poornima Institute of Engineering and Technology (PIET), Jaipur, Rajasthan, India, proudly announces the 1st International Conference on Computational Mathematics and Intelligent Systems (ICCMIS-2026) to be held on 30th–31st October 2026 in Hybrid Mode.
                </p>
                <p>
                  ICCMIS-2026 aims to bring together researchers, academicians, mathematicians, scientists, industry professionals, innovators, and students from across the globe to exchange ideas, research findings, innovations, and practical experiences in the rapidly evolving fields of computational mathematics, scientific computing, mathematical modelling, optimization techniques, artificial intelligence, machine learning, data science, intelligent systems, and emerging computational technologies.
                </p>
                <p>
                  The conference will provide an excellent international platform for interdisciplinary discussions, keynote talks, invited lectures, technical paper presentations, workshops, special sessions, and networking opportunities among researchers, academicians, industry experts, and policymakers working in mathematics, computing, and intelligent systems.
                </p>
                <p>
                  The conference encourages high-quality original research contributions addressing theoretical developments, computational methodologies, algorithmic innovations, mathematical foundations, intelligent decision-making systems, optimization frameworks, and real-world applications in science, engineering, healthcare, finance, manufacturing, communication systems, and sustainable development.
                </p>
              </div>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95 text-white"
                style={{
                  background: "linear-gradient(135deg, #0b0f19 0%, #1e293b 100%)",
                  color: "white",
                  boxShadow: "0 4px 18px rgba(11,15,25,0.3)",
                }}
              >
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Featured Image Block */}
          <motion.div
            className="col-span-1 md:col-span-2 lg:col-span-2 relative min-h-[350px] lg:min-h-full overflow-hidden group/img bg-brand-cream/10"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Image
              src={pic3}
              alt="ICCMIS-2026 Conference"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover/img:scale-105"
              priority
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(180deg, transparent 40%, rgba(9,11,38,0.7) 100%)",
              }}
            />
            {/* Caption badge */}
            <div
              className="absolute bottom-6 left-6 right-6 z-20 flex items-center gap-2 px-3 py-2 rounded-lg max-w-max transition-all duration-300 group-hover/img:translate-x-1"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(30,58,95,0.15)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: "#1E3A5F" }} />
              <span className="text-xs font-semibold" style={{ color: "#0b0f19" }}>
                ICCMIS-2026 · PIET Jaipur, India
              </span>
            </div>
          </motion.div>

          {/* Feature Cards */}
          {featureCards.map((card, index) => (
            <motion.div
              key={card.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.1 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="group relative flex flex-col gap-4 p-8 bg-white transition-all duration-300 hover:bg-slate-50/60"
            >
              {/* Subtle top accent line */}
              <div
                className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }}
              />

              {/* Icon + title row */}
              <div className="flex items-center gap-3">
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${card.color}15`,
                    border: `1px solid ${card.color}30`,
                  }}
                >
                  <Image
                    src={`/assets/${card.icon}.png`}
                    alt={card.title}
                    width={22}
                    height={22}
                    className="w-5 h-5 object-contain"
                    style={{ filter: "none", opacity: 0.85 }}
                  />
                </div>
                <h3
                  className="font-bold text-base leading-snug"
                  style={{ color: "#0b0f19" }}
                >
                  {card.title}
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-grow text-justify transition-opacity duration-300 opacity-65 group-hover:opacity-85"
                style={{ color: "#090B26" }}
              >
                {card.description}
              </p>

              {/* Bottom accent dot */}
              <div className="flex items-center gap-1.5 mt-auto pt-4">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: card.color }}
                />
                <span
                  className="text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: card.color }}
                >
                  ICCMIS-2026
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};