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
        background: "linear-gradient(135deg, #000b2e 0%, #001045 55%, #001a70 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,195,247,1) 1px, transparent 1px), linear-gradient(90deg, rgba(79,195,247,1) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full opacity-[0.12]"
        style={{ background: "radial-gradient(circle, #4fc3f7, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-52 w-52 rounded-full opacity-[0.10]"
        style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)" }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(79,195,247,0.6), rgba(167,139,250,0.5), transparent)" }}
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
              background: "linear-gradient(135deg, rgba(79,195,247,0.18), rgba(167,139,250,0.18))",
              border: "1px solid rgba(79,195,247,0.4)",
              color: "#7ed6f7",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#4fc3f7]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight mb-5"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 35%, #7ed6f7 65%, #c4b5fd 100%)",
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

const designationPool = [
  "Distinguished Professor of Applied Mathematics",
  "Professor of Computational Mathematics",
  "Director, Intelligent Systems Research Center",
  "Principal Scientist, AI & Optimization",
  "Senior Research Fellow",
];

const institutionPool = [
  "Indian Institute of Technology (IIT)",
  "Renowned Technical University",
  "National Institute of Technology (NIT)",
  "Global Institute of Computational Sciences",
  "State Research Laboratory",
];

const countryPool = [
  "INDIA",
  "USA",
  "GERMANY",
  "UK",
  "JAPAN",
  "CANADA",
  "SINGAPORE",
  "AUSTRALIA"
];

// Generate 15 placeholder speakers
const speakers: Speaker[] = Array.from({ length: 15 }, (_, i) => {
  const index = i + 1;
  return {
    id: `speaker-${index}`,
    name: `Keynote Speaker ${index}`,
    designation: designationPool[i % designationPool.length],
    institution: institutionPool[i % institutionPool.length],
    country: countryPool[i % countryPool.length],
    image: defaultPhoto,
  };
});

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
        background: "linear-gradient(180deg, #ffffff 0%, #f4f7ff 50%, #eaefff 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#001E80 1px, transparent 1px), linear-gradient(90deg, #001E80 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="container px-4 relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#010D3E] mb-4">
            Distinguished Keynote Speakers
          </h2>
          <p className="text-[#010D3E]/60 text-sm sm:text-base max-w-2xl mx-auto">
            Meet the global experts, researchers, and academic leaders sharing their insights at ICCMIS-2026.
          </p>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-[#4fc3f7] to-[#a78bfa]" />
        </div>

        <div className="px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {speakers.map((speaker, index) => (
              <motion.div
                key={speaker.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={index}
                className="group p-6 rounded-2xl border border-[#001E80]/5 bg-white transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(0,30,128,0.08)] hover:-translate-y-2 hover:border-[#001E80]/15 flex flex-col h-full items-center text-center"
              >
                {/* Speaker Image */}
                <div className="w-28 h-28 mb-5 rounded-full overflow-hidden shadow-md border-4 border-[#001E80]/5 group-hover:border-[#001E80]/20 transition-colors duration-300 relative flex-shrink-0">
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
                  <h3 className="font-bold text-lg tracking-tight text-[#010D3E] mb-1.5 group-hover:text-[#001E80] transition-colors line-clamp-1">
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-[#001E80] font-bold mb-3 line-clamp-2 min-h-[2rem] flex items-center justify-center">
                    {speaker.designation}
                  </p>
                  <div className="mt-auto pt-3 border-t border-slate-100 w-full">
                    <p className="text-xs text-[#010D3E]/80 font-medium mb-1 line-clamp-2 min-h-[2rem]">
                      {speaker.institution}
                    </p>
                    <p className="text-[10px] text-[#010D3E]/50 font-bold uppercase tracking-wider">
                      {speaker.country}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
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
