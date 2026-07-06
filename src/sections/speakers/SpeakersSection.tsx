"use client";
import { motion } from "framer-motion";
import Image from "next/image";

// Using direct public path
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

export const SpeakersSection = () => {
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {speakers.map((speaker, index) => (
              <motion.div
                key={speaker.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={index}
                className="group p-6 rounded-2xl border border-[#4849F8]/5 bg-white transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(72,73,248,0.08)] hover:-translate-y-2 hover:border-[#4849F8]/15 flex flex-col h-full items-center text-center"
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
