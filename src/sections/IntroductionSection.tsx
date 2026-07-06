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
    color: "#ABC4FF",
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
    color: "#ABC4FF",
  },
  {
    id: 4,
    title: "Springer Publication",
    description:
      "Accepted and presented papers will be proposed for publication in Springer Conference Proceedings Series.",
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
            "linear-gradient(rgba(72,73,248,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(72,73,248,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full opacity-[0.18]"
        style={{ background: "radial-gradient(circle, #c7e9fb, transparent 70%)" }}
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
              background: "linear-gradient(135deg, rgba(72,73,248,0.06), rgba(171,196,255,0.08))",
              border: "1px solid rgba(72,73,248,0.18)",
              color: "#4849F8",
            }}
          >
            About the Conference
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
            style={{ background: "linear-gradient(90deg, #ABC4FF, #DDF344)" }}
          />
        </motion.div>

        {/* ── Body: text + image ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center mb-16">
          {/* Text column */}
          <motion.div
            className="w-full lg:w-1/2"
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3
              className="font-semibold mb-5 leading-snug"
              style={{
                fontSize: "clamp(1.2rem, 2.2vw, 1.55rem)",
                color: "#0A0D3A",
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

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95"
              style={{
                background: "#ABC4FF",
                color: "white",
                boxShadow: "0 4px 18px rgba(171,196,255,0.25)",
              }}
            >
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

          {/* Image column */}
          <motion.div
            className="w-full lg:w-1/2 flex-shrink-0 flex items-center justify-center mt-8 lg:mt-0"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div
              className="relative w-full rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 0 0 1px rgba(72,73,248,0.05), 0 20px 40px -10px rgba(72,73,248,0.15)",
              }}
            >
              {/* Gradient overlay on image */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background: "linear-gradient(180deg, transparent 55%, rgba(7,9,36,0.8) 100%)",
                }}
              />
              <Image
                src={pic3}
                alt="ICCMIS-2026 Conference"
                width={800}
                height={500}
                className="w-full aspect-[4/3] sm:aspect-video object-cover"
                priority
              />
              {/* Caption badge */}
              <div
                className="absolute bottom-4 left-4 right-4 z-20 flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{
                  background: "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(72,73,248,0.15)",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: "#ABC4FF" }} />
                <span className="text-xs font-medium" style={{ color: "#0A0D3A", opacity: 0.8 }}>
                  ICCMIS-2026 · PIET Jaipur, India
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Feature cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {featureCards.map((card, index) => (
            <motion.div
              key={card.id}
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.97 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { delay: 0.1 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 22 } }}
              className="flex items-start gap-4 p-5 rounded-xl transition-all duration-200"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(72,73,248,0.10)",
                boxShadow: "0 2px 16px rgba(72,73,248,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = `1px solid ${card.color}50`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${card.color}20`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(72,73,248,0.10)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(72,73,248,0.07)";
              }}
            >
              {/* Icon */}
              <div
                className="h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${card.color}18`, border: `1px solid ${card.color}30` }}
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

              <div>
                <h3
                  className="font-semibold text-base mb-1.5"
                  style={{ color: card.color }}
                >
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#090B26", opacity: 0.65 }}>
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};