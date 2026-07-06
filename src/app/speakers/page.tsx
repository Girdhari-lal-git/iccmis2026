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

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(171,196,255,0.6), rgba(221,243,68,0.5), transparent)" }}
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
              background: "linear-gradient(135deg, rgba(171,196,255,0.18), rgba(221,243,68,0.18))",
              border: "1px solid rgba(171,196,255,0.4)",
              color: "#ABC4FF",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ABC4FF]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight mb-5"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 35%, #ABC4FF 65%, #DDF344 100%)",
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
    name: "Prof. Keynote Speaker–1",
    designation: "Professor, Department of Computational Mathematics",
    institution: "Global University",
    country: "USA",
    image: defaultPhoto,
  },
  {
    id: "speaker-2",
    name: "Prof. Keynote Speaker–2",
    designation: "Professor, School of Artificial Intelligence",
    institution: "International Research University",
    country: "United Kingdom",
    image: defaultPhoto,
  },
  {
    id: "speaker-3",
    name: "Prof. Keynote Speaker–3",
    designation: "Director, Center for Intelligent Systems",
    institution: "European Institute of Technology",
    country: "Germany",
    image: defaultPhoto,
  },
  {
    id: "speaker-4",
    name: "Prof. Keynote Speaker–4",
    designation: "Professor, Department of Applied Mathematics and Computing",
    institution: "National University",
    country: "Australia",
    image: defaultPhoto,
  },
  {
    id: "speaker-5",
    name: "Prof. Keynote Speaker–5",
    designation: "Professor, School of Data Science and Analytics",
    institution: "Global Technology University",
    country: "Singapore",
    image: defaultPhoto,
  },
  {
    id: "speaker-6",
    name: "Prof. Keynote Speaker–6",
    designation: "Director, Advanced Computational Research Centre",
    institution: "International Science University",
    country: "Japan",
    image: defaultPhoto,
  },
  {
    id: "speaker-7",
    name: "Prof. Keynote Speaker–7",
    designation: "Professor, Department of Mathematics",
    institution: "Premier Institute of Technology",
    country: "India",
    image: defaultPhoto,
  },
  {
    id: "speaker-8",
    name: "Prof. Keynote Speaker–8",
    designation: "Professor, Department of Computer Science and Engineering",
    institution: "Leading Research Institute",
    country: "India",
    image: defaultPhoto,
  },
  {
    id: "speaker-9",
    name: "Prof. Keynote Speaker–9",
    designation: "Professor, School of Artificial Intelligence and Machine Learning",
    institution: "National Institute of Excellence",
    country: "India",
    image: defaultPhoto,
  },
  {
    id: "speaker-10",
    name: "Prof. Keynote Speaker–10",
    designation: "Professor, Department of Scientific Computing",
    institution: "Institute of Advanced Studies",
    country: "India",
    image: defaultPhoto,
  },
  {
    id: "speaker-11",
    name: "Prof. Keynote Speaker–11",
    designation: "Professor, Department of Optimization and Operations Research",
    institution: "International University",
    country: "Canada",
    image: defaultPhoto,
  },
  {
    id: "speaker-12",
    name: "Prof. Keynote Speaker–12",
    designation: "Professor, Department of Computational Intelligence",
    institution: "European Research University",
    country: "France",
    image: defaultPhoto,
  },
  {
    id: "speaker-13",
    name: "Prof. Keynote Speaker–13",
    designation: "Professor, School of Data Analytics and Intelligent Systems",
    institution: "International Technology University",
    country: "Netherlands",
    image: defaultPhoto,
  },
  {
    id: "speaker-14",
    name: "Prof. Keynote Speaker–14",
    designation: "Professor, Department of Applied Mathematics",
    institution: "Global Science Institute",
    country: "Italy",
    image: defaultPhoto,
  },
  {
    id: "speaker-15",
    name: "Prof. Keynote Speaker–15",
    designation: "Director, Centre for Artificial Intelligence and Computational Sciences",
    institution: "International Research Academy",
    country: "South Korea",
    image: defaultPhoto,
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
          backgroundImage: "linear-gradient(#4849F8 1px, transparent 1px), linear-gradient(90deg, #4849F8 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="container px-4 relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b0f19] mb-4">
            Distinguished Keynote Speakers
          </h2>
          <p className="text-[#0b0f19]/60 text-sm sm:text-base max-w-2xl mx-auto">
            Meet the global experts, researchers, and academic leaders sharing their insights at ICCMIS-2026.
          </p>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-[#ABC4FF] to-[#DDF344]" />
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
                <div className="w-28 h-28 mb-5 rounded-full overflow-hidden shadow-md border-4 border-[#4849F8]/5 group-hover:border-[#4849F8]/20 transition-colors duration-300 relative flex-shrink-0">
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
                  <h3 className="font-bold text-lg tracking-tight text-[#0b0f19] mb-1.5 group-hover:text-[#4849F8] transition-colors line-clamp-1">
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-[#4849F8] font-bold mb-3 line-clamp-2 min-h-[2rem] flex items-center justify-center">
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
