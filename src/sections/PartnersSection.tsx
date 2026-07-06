"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ieeeLogoPath = "/assets/pics/ieee_sb.png";
const acmLogoPath = "/assets/pics/acm.png";
const ieteLogoPath = "/assets/pics/iete.png";
const crc = "/assets/pics/crc.png";
const taru = "/assets/pics/taru.png";
const idea = "/assets/pics/idea.png";
const logoIci = "/assets/pics/logo-ici.png";

type PartnerType = "technical" | "publication" | "organizing";

interface Partner {
  id: string;
  name: string;
  bio: string;
  logo: string;
  type: PartnerType;
}

const partners: Partner[] = [
  {
    id: "tech-1",
    name: "IETE",
    bio: "Institution of Electronics and Telecommunication Engineers — promoting electronics and telecommunication engineering in India.",
    logo: ieteLogoPath,
    type: "technical",
  },
  {
    id: "tech-2",
    name: "IEEE Student Branch",
    bio: "IEEE Student Branch STB10159 at Poornima Institute of Engineering and Technology.",
    logo: ieeeLogoPath,
    type: "technical",
  },
  {
    id: "tech-3",
    name: "ACM",
    bio: "Association for Computing Machinery — international learned society for computing professionals and researchers.",
    logo: acmLogoPath,
    type: "technical",
  },
  {
    id: "pub-1",
    name: "Springer Lecture Notes",
    bio: "Proposed publisher of scientific conference proceedings, including Lecture Notes in Networks and Systems (LNNS) or CCIS series.",
    logo: logoIci,
    type: "publication",
  },
  {
    id: "pub-2",
    name: "Taru Publication",
    bio: "Leading publisher of academic research papers and technical journals.",
    logo: taru,
    type: "publication",
  },
  {
    id: "pub-3",
    name: "*CRC Publication",
    bio: "Premier publisher of technical and scientific resources with global reach.",
    logo: crc,
    type: "publication",
  },
  // {
  //   id: "org-1",
  //   name: "AICTE IDEA Lab, PIET",
  //   bio: "Innovation, Design, Engineering, and Art Laboratory at Poornima Institute of Engineering & Technology.",
  //   logo: idea,
  //   type: "organizing",
  // },
];

const tabs: { key: PartnerType; label: string }[] = [
  { key: "technical", label: "Technical Partners" },
  { key: "publication", label: "Publication Partners" },
  // { key: "organizing", label: "Organizing Partners" },
];

const contentVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, staggerChildren: 0.08 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export const PartnersSection = () => {
  const [activeTab, setActiveTab] = useState<PartnerType>("technical");
  const filtered = partners.filter((p) => p.type === activeTab);

  return (
    <section
      className="relative w-full py-10 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
    >
      {/* Subtle navy grid */}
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
      <div aria-hidden className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #c7e9fb, transparent 70%)" }} />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-1/4 h-52 w-52 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #ddd6fe, transparent 70%)" }} />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">

        {/* ── Section header ── */}
        <div className="text-center mb-12">
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-4"
            style={{
              background: "linear-gradient(135deg, rgba(72,73,248,0.07), rgba(171,196,255,0.10))",
              border: "1px solid rgba(72,73,248,0.18)",
              color: "#4849F8",
            }}
          >
            Partners & Supporters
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
            Our Partners
          </h2>

          <p
            className="mt-3 mx-auto text-base sm:text-lg"
            style={{ color: "#090B26", opacity: 0.6, maxWidth: "38rem", lineHeight: 1.75 }}
          >
            ICCMIS-2026 is proudly supported by leading academic and industry partners dedicated to advancing research and innovation.
          </p>

          <div
            className="mx-auto mt-5 h-px w-20"
            style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }}
          />
        </div>

        {/* ── Tab switcher ── */}
        <div className="flex justify-center mb-12">
          <div
            className="inline-flex rounded-xl p-1 gap-1"
            style={{
              background: "rgba(72,73,248,0.06)",
              border: "1px solid rgba(72,73,248,0.12)",
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="relative px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 tracking-wide"
                  style={{
                    color: isActive ? "#0A0D3A" : "#090B26",
                    opacity: isActive ? 1 : 0.5,
                    background: isActive ? "#ffffff" : "transparent",
                    boxShadow: isActive ? "0 1px 8px rgba(72,73,248,0.12)" : "none",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "#ffffff", boxShadow: "0 1px 8px rgba(72,73,248,0.12)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Cards grid — centred ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-wrap justify-center gap-6"
          >
            {filtered.map((partner) => (
              <motion.div
                key={partner.id}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200"
                style={{
                  width: "clamp(240px, 28vw, 300px)",
                  border: "1px solid rgba(72,73,248,0.09)",
                  boxShadow: "0 2px 18px rgba(72,73,248,0.07)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(171,196,255,0.45)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 28px rgba(171,196,255,0.18)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(72,73,248,0.09)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 18px rgba(72,73,248,0.07)";
                }}
              >
                {/* Logo area */}
                <div
                  className="flex items-center justify-center p-8"
                  style={{ background: "linear-gradient(135deg, #f8faff 0%, #eef2ff 100%)", minHeight: 160 }}
                >
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={160}
                    height={100}
                    className="object-contain w-auto"
                    style={{ maxHeight: 90 }}
                  />
                </div>

                {/* Divider */}
                <div
                  className="h-px w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg, transparent, #ABC4FF, transparent)" }}
                />

                {/* Content */}
                <div className="flex flex-col gap-2 p-5 flex-grow">
                  <h3
                    className="font-bold text-base text-center leading-snug"
                    style={{ color: "#0A0D3A" }}
                  >
                    {partner.name}
                  </h3>
                  <p
                    className="text-xs text-center leading-relaxed"
                    style={{ color: "#090B26", opacity: 0.62 }}
                  >
                    {partner.bio}
                  </p>

                  {/* Footer badge */}
                  <div className="flex justify-center mt-auto pt-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                      style={{
                        background: "rgba(72,73,248,0.06)",
                        border: "1px solid rgba(72,73,248,0.12)",
                        color: "#4849F8",
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ABC4FF]" />
                      ICCMIS-2026
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};