"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// SpeakersHero Component
const SpeakersHero = () => {
  const heroRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full flex flex-col items-center justify-center overflow-hidden animate-fade-in"
      style={{
        minHeight: "52vh",
        background: "linear-gradient(135deg, #0b0f19 0%, #161f30 50%, #1e293b 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #1E3A5F, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-52 w-52 rounded-full opacity-[0.05]"
        style={{ background: "radial-gradient(circle, #1E3A5F, transparent 70%)" }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), rgba(255,255,255,0.1), transparent)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4 py-20 sm:py-28 mx-auto">
        <motion.div
          className="flex flex-col items-center justify-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Conference Tag */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-5"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.1))",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#cbd5e1",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight mb-5 text-white"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 60%, #cbd5e1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
              maxWidth: "50rem",
            }}
          >
            Conference Speakers
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;Learn from the distinguished experts shaping the future of technology&rdquo;
          </motion.p>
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

// SpeakersSection Component
const defaultPhoto = "/assets/user.jpeg";

interface Speaker {
  id: string;
  name: string;
  designation: string;
  institution: string;
  country: string;
  image: string;
}

const speakers: Speaker[] = [
  {
    id: "speaker-1",
    name: "Aled Williams",
    designation: "Professor of Mathematics",
    institution: "Royal Holloway, University of London",
    country: "United Kingdom",
    image: "/speakers/aled.jpeg",
  },
  {
    id: "speaker-2",
    name: "David Smith",
    designation: "Professor of Applied Mathematics",
    institution: "University of Birmingham",
    country: "United Kingdom",
    image: "/speakers/david.jpeg",
  },
  {
    id: "speaker-3",
    name: "Scott Armstrong",
    designation: "Professor of Mathematics",
    institution: "New York University",
    country: "USA",
    image: "/speakers/scott.jpg",
  },
  {
    id: "speaker-4",
    name: "Sylvia Serfaty",
    designation: "Silver Professor of Mathematics",
    institution: "New York University",
    country: "USA",
    image: "/speakers/sylvia.jpg",
  },
  {
    id: "speaker-5",
    name: "Dr. Murali Krishna Vemuri",
    designation: "Professor of Mathematics",
    institution: "IIT BHU",
    country: "India",
    image: "/speakers/murali.jpg",
  },
  {
    id: "speaker-6",
    name: "Prof. Mike Hinchey",
    designation: "Chair",
    institution: "IEEE UK and Ireland Section",
    country: "United Kingdom",
    image: "/speakers/mike.jpg",
  },
  {
    id: "speaker-7",
    name: "Prof. Zdzislaw Polkowski",
    designation: "Professor & Rector's Representative for International Cooperation",
    institution: "WSG University Bydgoszcz",
    country: "Poland",
    image: "/speakers/zdzislaw.jpg",
  },
  {
    id: "speaker-8",
    name: "Shalini Jain",
    designation: "Associate Professor",
    institution: "University of Rajasthan",
    country: "India",
    image: "/speakers/shalini.jpg",
  },
];

const SpeakersSection = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * (index % 6), // Stagger delay reset per row-like grouping
        duration: 0.5
      }
    })
  };

  return (
    <section
      className="py-12 sm:py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#1E3A5F 1px, transparent 1px), linear-gradient(90deg, #1E3A5F 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="container px-4 relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b0f19] mb-4">
            Proposed Keynote Speakers
          </h2>
          <p className="text-[#0b0f19]/60 text-sm sm:text-base max-w-4xl mx-auto leading-relaxed">
            ICCMIS-2026 will feature keynote talks by distinguished academicians, mathematicians, researchers, scientists, and industry experts from reputed international universities, research institutions, and organizations across the globe.
          </p>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-[#1E3A5F] to-[#DDF344]" />
        </div>

        <div className="px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden max-w-7xl mx-auto shadow-xl shadow-brand-neon/5">
            {speakers.map((speaker, index) => (
              <motion.div
                key={speaker.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={index}
                className="group p-6 bg-white transition-all duration-300 hover:bg-slate-50/60 flex flex-col h-full items-center text-center"
              >
                {/* Speaker Image */}
                <div className="w-28 h-28 mb-5 rounded-full overflow-hidden shadow-md border-4 border-[#1E3A5F]/5 group-hover:border-[#1E3A5F]/20 transition-colors duration-300 relative flex-shrink-0">
                  <Image
                    src={speaker.image}
                    alt={`${speaker.name} photo`}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>

                {/* Speaker Details */}
                <div className="flex-grow flex flex-col w-full">
                  <h3 className="font-bold text-lg tracking-tight text-[#0b0f19] mb-1.5 group-hover:text-[#1E3A5F] transition-colors line-clamp-1">
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-[#1E3A5F] font-bold mb-3 line-clamp-2 min-h-[2rem] flex items-center justify-center">
                    {speaker.designation}
                  </p>
                  <div className="mt-auto pt-3 border-t border-slate-100 w-full">
                    <p className="text-xs text-[#0b0f19]/80 font-medium mb-1 line-clamp-2 min-h-[2rem]">
                      {speaker.institution}
                    </p>
                    <p className="text-[10px] text-[#0b0f19]/50 font-bold uppercase tracking-wider">
                      {speaker.country}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Keynote Sessions Insights (Outro) */}
        <div className="mt-16 text-center max-w-4xl mx-auto px-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#1E3A5F]/5 border border-[#1E3A5F]/10 shadow-lg backdrop-blur-sm">
            <p className="text-[#0b0f19]/70 text-sm sm:text-base leading-relaxed">
              The keynote sessions will provide valuable insights into emerging trends, innovative research directions, interdisciplinary applications, and future challenges in the fields of computational mathematics, intelligent systems, artificial intelligence, machine learning, optimization techniques, scientific computing, and advanced computational technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function SpeakersPage() {
  return (
    <div>
      <SpeakersHero />
      <SpeakersSection />
    </div>
  );
}
