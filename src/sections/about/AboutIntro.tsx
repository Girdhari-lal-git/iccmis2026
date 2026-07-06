"use client";
import { motion } from "framer-motion";

const stats = [
  {
    number: "4",
    label: "Conference Tracks",
    description: "Specialized research areas",
    id: 1
  },
  {
    number: "15",
    label: "Keynote Speakers",
    description: "Distinguished experts",
    id: 2
  },
  {
    number: "2",
    label: "Conference Days",
    description: "Packed with sessions",
    id: 3
  },
  {
    number: "60+",
    label: "TPC Members",
    description: "National & International",
    id: 4
  }
];

const objectives = [
  "To provide an international platform for sharing innovative research in computational mathematics, intelligent systems, and interdisciplinary computational technologies.",
  "To encourage interdisciplinary collaboration among academia, industry, research organizations, and government institutions.",
  "To discuss recent advancements and future directions in computational mathematics, artificial intelligence, machine learning, data science, computational intelligence, and intelligent systems.",
  "To promote high-quality research publications, knowledge dissemination, and technology transfer through peer-reviewed conference proceedings.",
  "To encourage young researchers, scholars, innovators, and students to contribute to scientific research, technological innovation, and sustainable development.",
  "To strengthen national and international research networking, collaboration, and innovation in computational mathematics, intelligent systems, and their multidisciplinary applications."
];

export const AboutIntro = () => {
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.15 * index,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(72,73,248, 0.15)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
    >
      {/* Faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(72,73,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(72,73,248,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-20 flex flex-col gap-24">
        <div className="text-center">
          <h2
            className="font-bold leading-tight mt-2"
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              background: "linear-gradient(135deg, #0A0D3A 30%, #0038c8 70%, #ABC4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            About ICCMIS-2026
          </h2>
          <p className="mt-3 mx-auto text-base" style={{ color: "#090B26", opacity: 0.6, maxWidth: "40rem", lineHeight: 1.75 }}>
            1st International Conference on Computational Mathematics and Intelligent Systems
          </p>
          <div className="mx-auto mt-4 h-px w-16" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
        </div>

        <motion.div
          className="max-w-4xl mx-auto rounded-2xl p-7 md:p-10 space-y-7"
          style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="text-sm md:text-base leading-relaxed text-justify space-y-5" style={{ color: "#090B26", opacity: 0.72 }}>
            <p>
              The 1st International Conference on Computational Mathematics and Intelligent Systems (ICCMIS-2026) is an international interdisciplinary conference dedicated to recent advancements in computational mathematics, intelligent systems, artificial intelligence, scientific computing, optimization techniques, mathematical modelling, data science, and emerging computational technologies.
            </p>

            <p>
              The conference aims to provide a global platform for researchers, academicians, mathematicians, scientists, engineers, industry professionals, and students to exchange ideas, share research outcomes, discuss practical challenges, and explore future directions in computational and intelligent technologies. ICCMIS-2026 seeks to promote collaboration among academia, industry, research organizations, and government agencies to address complex scientific and technological problems through innovative mathematical and computational approaches.
            </p>

            <p>
              The rapid advancement of intelligent systems, machine learning algorithms, optimization methodologies, and data-driven technologies has significantly transformed various sectors including healthcare, manufacturing, finance, communication systems, transportation, energy, and sustainable development. ICCMIS-2026 will serve as a forum for discussing these developments and identifying future research opportunities in computational sciences and intelligent technologies.
            </p>
          </div>
        </motion.div>

        {/* Objectives Section */}
        <motion.div
          className="max-w-4xl mx-auto rounded-2xl p-7 md:p-10 space-y-6"
          style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className="font-bold text-xl md:text-2xl mb-4" style={{ color: "#0A0D3A" }}>
            Conference Objectives
          </h3>
          <ul className="space-y-4">
            {objectives.map((obj, i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base text-justify" style={{ color: "#090B26", opacity: 0.8 }}>
                <span className="h-2 w-2 rounded-full mt-2 flex-shrink-0 bg-[#ABC4FF]" />
                {obj}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Stats Section */}
        <div className="mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                className="flex flex-col items-center justify-center p-8 text-center rounded-3xl transition-all duration-200"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(72,73,248,0.09)",
                  boxShadow: "0 4px 24px rgba(72,73,248,0.08)",
                }}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(171,196,255,0.5)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(171,196,255,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(72,73,248,0.09)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(72,73,248,0.08)";
                }}
              >
                <div
                  className="text-5xl md:text-6xl font-bold mb-3"
                  style={{ color: index % 2 === 0 ? "#ABC4FF" : "#DDF344" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm font-semibold leading-tight mb-1" style={{ color: "#0A0D3A" }}>
                  {stat.label}
                </div>
                <div className="text-xs text-[#090B26]/50">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
