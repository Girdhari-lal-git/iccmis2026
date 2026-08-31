"use client";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaFileAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaAward,
  FaChartBar,
  FaExternalLinkAlt,
  FaBookOpen,
  FaShieldAlt,
  FaInfoCircle,
  FaGavel,
  FaTrophy,
  FaMedal
} from "react-icons/fa";

// CallForPaperHero Component
const CallForPaperHero = () => {
  return (
    <section
      className="relative w-full flex items-center justify-center overflow-hidden"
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

      {/* Top accent line — matches navbar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), rgba(255,255,255,0.1), transparent)" }}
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
              background: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.1))",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#cbd5e1",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight text-white"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 60%, #cbd5e1 100%)",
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
              href="https://cmt3.research.microsoft.com/ICCMIS2026/Submission/Index"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] hover:shadow-xl active:scale-95 bg-white text-[#1E3A5F]"
              style={{
                boxShadow: "0 4px 20px rgba(255,255,255,0.2)",
              }}
            >
              Submit via CMT
              <FaExternalLinkAlt className="text-xs" />
            </a>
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

// SectionHeading Sub-component
function SectionHeading({ label, title, desc }: { label: string; title: string; desc?: string }) {
  return (
    <div className="text-center mb-12">
      <span
        className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-4"
        style={{
          background: "linear-gradient(135deg, rgba(30,58,95,0.07), rgba(91,141,184,0.10))",
          border: "1px solid rgba(30,58,95,0.18)",
          color: "#1E3A5F",
        }}
      >
        {label}
      </span>
      <h2
        className="font-bold leading-tight mt-2"
        style={{
          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          background: "linear-gradient(135deg, #1E3A5F 30%, #3a6b94 70%, #5B8DB8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
      {desc && (
        <p className="mt-3 mx-auto text-base" style={{ color: "#0b0f19", opacity: 0.6, maxWidth: "40rem", lineHeight: 1.75 }}>
          {desc}
        </p>
      )}
      <div className="mx-auto mt-4 h-px w-16" style={{ background: "linear-gradient(90deg,#1E3A5F,#DDF344)" }} />
    </div>
  );
}

// Data Sets
const tracksData = [
  {
    title: "Track 1: Advanced Computational Mathematical Methods",
    items: [
      "Numerical Methods for Engineering Problems",
      "Computational Algebra in Cryptography and Cybersecurity",
      "Matrix Computations in Data Science and Machine Learning",
      "Differential and Integral Equations in Physical Systems",
      "Discrete Mathematics for Computer Science Applications",
      "Evolutionary Computation and Metaheuristics",
      "Swarm Intelligence and Nature-Inspired Computing",
      "Mathematical Methods for Quantum Computing and Security",
      "Fuzzy Sets and its Applications"
    ]
  },
  {
    title: "Track 2: Mathematical Modelling for Sustainable Systems",
    items: [
      "Climate Change and Environmental Simulation (SDG 13)",
      "Sustainable Agriculture and Crop Planning Optimization (SDG 2)",
      "Optimization Models for Sustainable Resource",
      "Smart Cities and Urban Systems Modeling (SDG 9)",
      "Predictive Analytics and Intelligent Simulation",
      "Geospatial and Remote Sensing Analytics",
      "Resource Allocation and Scheduling",
      "AI for Smart Manufacturing and Industry 5.0",
      "Stochastic Modelling, Uncertainty Quantification, and Dynamical Systems"
    ]
  },
  {
    title: "Track 3: Applied Mathematics for Engineering and Smart Systems",
    items: [
      "Computational Fluid Dynamics and Heat Transfer",
      "Computational Engineering and Smart Manufacturing",
      "Computational Optimization in Industry and Logistics",
      "Smart Manufacturing and Industrial Systems Modeling",
      "Smart Transportation and Network Optimization",
      "Smart Energy Systems for Renewable Energy and Grid Optimization",
      "Sustainable Materials and Green Engineering",
      "Digital Twins and Simulation Technologies",
      "Geospatial Analytics and Remote Sensing"
    ]
  },
  {
    title: "Track 4: Mathematics for Intelligent Technologies, Applications and Smart Systems",
    items: [
      "Nanotechnology Applications in Healthcare, Energy, and Advanced Materials (SDG 3)",
      "Internet of Things (IoT) Applications for Smart and Connected Systems",
      "Smart Sensor Technologies for Real-Time Monitoring and Automation",
      "Intelligent Embedded Systems for Next-Generation Smart Devices",
      "Mathematical Aspects of Quantum Artificial Intelligence",
      "Digital Signal and Image Processing",
      "Artificial Intelligence and Data Analytics in FinTech Applications",
      "Autonomous Systems and Robotics",
      "Cloud and Edge Computing Applications"
    ]
  }
];

const importantDates = [
  { label: "Paper Submission Opens", date: "15 July 2026" },
  { label: "Paper Submission Deadline", date: "01 September 2026" },
  { label: "Acceptance Notification", date: "30 September 2026" },
  { label: "Camera Ready Submission", date: "10 October 2026" },
  { label: "Registration Deadline", date: "15 October 2026" },
  { label: "Conference Dates", date: "30–31 October 2026", highlight: true },
];

const registrationFees = [
 
  { category: "Faculty", earlyBird: "INR 8,000", regular: "INR 9,000" },
  { category: "Faculty with International Co-Author", earlyBird: "INR 7,000", regular: "INR 8,000" },
  { category: "International Author", earlyBird: "USD 120", regular: "USD 150" },
  { category: "Industry Professional", earlyBird: "INR 8,500", regular: "INR 9,500" },
  { category: "Ph.D. Scholar", earlyBird: "INR 6,500", regular: "INR 7,500" },
  { category: "PG / UG Student", earlyBird: "INR 6,000", regular: "INR 6,500" },
  { category: "Attendee", earlyBird: "INR 1,500", regular: "INR 2,000" },
];

const registrationIncludes = [
  "Conference Proceedings Access",
  "Participation Certificate",
  "Conference Kit (Offline Participants)",
  "Technical Sessions",
  "Keynote Sessions",
  "Lunch & Refreshments (Offline Participants)"
];

const qaMeasures = [
  "Rigorous double-blind peer-review process",
  "Minimum two independent reviewers for each paper",
  "Technical quality evaluation by domain experts",
  "Plagiarism verification using standard plagiarism detection tools",
  "AI-generated content verification",
  "Ethical compliance monitoring",
  // "Springer formatting and template verification",
  "Final technical approval by the Technical Program Committee"
];

const publications = [
  {
    title: "Journal of Computational Management and Information Systems",
    publisher: "Taru Publications",
    description:
      "Selected ICCMIS 2026 papers will be considered for publication in a Special Issue.",
    link: "https://tarupublications.com/journals/jcmiss/"
  },

  // Future journals
  // {
  //   title:"Springer Book Series",
  //   publisher:"Springer Nature",
  //   description:"Selected papers...",
  //   link:"..."
  // }
];
const CallForPaperContent = () => {
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
    >
      {/* Faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,58,95,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,95,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-20 flex flex-col gap-24 max-w-7xl mx-auto">

        {/* ── Section 1: Intro & Invitation ── */}
        <motion.div id="call-for-papers" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionHeading label="" title="Call for Papers" />

          <div
            className="rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(30,58,95,0.09)", boxShadow: "0 4px 24px rgba(30,58,95,0.08)" }}
          >
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              ICCMIS-2026 invites original, unpublished, and high-quality research papers from academicians, researchers, mathematicians, scientists, industry professionals, and students.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              Authors are encouraged to submit innovative research contributions, theoretical developments, mathematical models, computational methodologies, algorithmic innovations, experimental analyses, practical implementations, and review articles related to conference themes.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700 font-semibold text-slate-900 border-l-4 border-[#1E3A5F] pl-4">
              All submitted papers must represent original work and should not be under consideration elsewhere.
            </p>
          </div>
        </motion.div>

        {/* ── Section 2: Tracks ── */}
        <motion.div id="tracks" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading
            label="Research Areas"
            title="Conference Tracks"
            desc="Broad themes covering computational mathematics, modeling, optimization, and intelligent applications."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {tracksData.map((track, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 flex flex-col rounded-2xl transition-all duration-300 hover:shadow-lg"
                style={{ border: "1px solid rgba(30,58,95,0.08)" }}
              >
                <h3 className="font-bold text-lg text-[#0b0f19] mb-4 border-b pb-3 flex items-center gap-2">
                  <span className="h-4 w-1 bg-[#1E3A5F] rounded-full inline-block" />
                  {track.title}
                </h3>
                <ul className="space-y-2.5 flex-grow">
                  {track.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex gap-2 text-xs sm:text-sm text-slate-600 leading-normal">
                      <span className="h-1.5 w-1.5 rounded-full mt-1.5 bg-[#1E3A5F] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Section 3: Paper Submission Guidelines ── */}
        <motion.div id="guidelines" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Guidelines" title="Paper Submission Guidelines" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Left Card: Guidelines List */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-6" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
              <div>
                <h3 className="font-bold text-lg mb-3 text-[#0b0f19] flex items-center gap-2">
                  <FaFileAlt className="text-[#1E3A5F]" />
                  Manuscript Preparation
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-4 italic">
                  Authors are invited to submit original and unpublished research papers relevant to the conference themes.
                </p>
                <ul className="space-y-3">
                  {[
                    // "Papers must follow Springer formatting guidelines.",
                    // "Manuscripts should be prepared using Springer MS Word or LaTeX templates.",
                    "Manuscripts must be prepared using the official conference template available on the conference website.",
                    "Papers should be up to six (6) pages, including figures, tables, and references. (Refer IEEE manuscript template)",
                    "The abstract should not exceed 200 words.",
                    "Submitted papers must not be under consideration for publication elsewhere.",
                  "The similarity index must not exceed 10% (excluding references), and all papers will undergo plagiarism screening.",
                  "The full article must be submitted as a MS Word file in DOC or DOCX format.",
                  "Before submitting your paper, please ensure that the English used is clear, concise and coherent.",
                  ].map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-xs sm:text-sm text-slate-600 leading-normal">
                      <FaCheckCircle className="text-emerald-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              
            </div>

            {/* Right Card: Portals & Templates */}
            <div className="flex flex-col gap-6">
              {/* Submission Portal Card */}
              <div
                className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-4"
                style={{ border: "1px solid rgba(30,58,95,0.08)", boxShadow: "0 4px 20px rgba(30,58,95,0.02)" }}
              >
                <h3 className="font-bold text-lg text-[#0b0f19]">Paper Submission Portal</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Authors are required to submit manuscripts through the official Microsoft CMT Submission System.
                </p>

                <a
                  href="https://cmt3.research.microsoft.com/ICCMIS2026/Submission/Index"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.02] hover:shadow-md bg-[#1E3A5F] text-white w-full"
                >
                  Microsoft CMT Submission System
                  <FaExternalLinkAlt className="text-xs" />
                </a>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mt-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Microsoft CMT Acknowledgement</h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                    The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided free of charge by Microsoft, including Azure cloud support and software services.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-bold text-lg mb-3 text-[#0b0f19] flex items-center gap-2">
                  <FaShieldAlt className="text-[#1E3A5F]" />
                  Important Note:
                </h3>
                <ul className="space-y-3">
                  {[
                    "At least one author must register for the paper to be included in the conference. Only registered or presentation authors will be allowed to present papers and will be given the conference certificates. Nobody will be allowed to make more than two presentations during the conference. This is done to ensure diversity and inclusivity of more active participants in the conference. NO PAPER TO HAVE MORE THAN SIX AUTHORS."
                  ].map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-xs sm:text-sm text-slate-600 leading-normal">
                      <FaCheckCircle className="text-[#1E3A5F] w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

              {/* Springer LNCS Templates Card */}
              {/* <div
                className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-4"
                style={{ border: "1px solid rgba(72,73,248,0.08)", boxShadow: "0 4px 20px rgba(72,73,248,0.02)" }}
              >
                <h3 className="font-bold text-lg text-[#0b0f19]">Springer LNCS Templates</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Authors must prepare manuscripts strictly according to Springer LNCS formatting guidelines.
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://www.overleaf.com/latex/templates/springer-lecture-notes-in-computer-science/mvsnzybwlhzc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-xs sm:text-sm font-medium text-slate-700"
                  >
                    <span>Springer LNNS or CCIS LaTeX Template (Overleaf)</span>
                    <FaExternalLinkAlt className="text-slate-400 text-xs" />
                  </a>

                  <a
                    href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-xs sm:text-sm font-medium text-slate-700"
                  >
                    <span>Springer Author Guidelines Link</span>
                    <FaExternalLinkAlt className="text-slate-400 text-xs" />
                  </a>
                </div>
              </div> */}
            
          </div>
        </motion.div>

        {/* ── Section 4: Important Dates & Registration ── */}
        <motion.div id="dates-and-registration" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Schedule & Fees" title="Important Dates & Registration" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto items-start">

            {/* Dates & Inclusion (Left 5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Important Dates Box */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
                <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2 pb-3 border-b border-slate-100">
                  <FaCalendarAlt className="text-[#1E3A5F]" />
                  Important Dates
                </h3>
                <div className="space-y-3.5">
                  {importantDates.map((d, i) => (
                    <div
                      key={i}
                      className="group flex items-center justify-between gap-4 py-3 px-4 rounded-xl border transition-all duration-200"
                      style={{
                        background: d.highlight ? `linear-gradient(135deg, rgba(30,58,95,0.06), rgba(221,243,68,0.06))` : "#ffffff",
                        borderColor: d.highlight ? `rgba(30,58,95,0.25)` : "rgba(30,58,95,0.08)",
                        boxShadow: d.highlight ? "0 4px 12px rgba(30,58,95,0.04)" : "none"
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                          style={{
                            background: d.highlight ? "rgba(30,58,95,0.1)" : "rgba(30,58,95,0.03)",
                            color: d.highlight ? "#1E3A5F" : "#5B8DB8"
                          }}
                        >
                          <span className="text-xs font-bold font-mono">0{i+1}</span>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">
                          {d.label}
                        </span>
                      </div>
                      <span 
                        className="text-xs sm:text-sm font-extrabold px-3 py-1 rounded-full text-right"
                        style={{ 
                          background: d.highlight ? "#1E3A5F" : "rgba(30,58,95,0.05)",
                          color: d.highlight ? "#ffffff" : "#1E3A5F"
                        }}
                      >
                        {d.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Registration Includes */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-4" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
                <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                  <FaAward className="text-[#1E3A5F]" />
                  Registration Includes
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {registrationIncludes.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-slate-600 leading-normal">
                      <FaCheckCircle className="text-emerald-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Registration Table (Right 7 Cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
              <div>
                <h3 className="font-bold text-lg text-[#0b0f19] mb-1 flex items-center gap-2 pb-3 border-b border-slate-100">
                  <span className="p-1.5 rounded-lg bg-[#1E3A5F]/5 text-[#1E3A5F]"><FaAward className="w-4 h-4" /></span>
                  Registration Categories & Fee Details
                </h3>
                <p className="text-xs text-slate-400 mt-2 mb-4">
                  (Tentative and subject to revision based on publication and conference requirements)
                </p>

                <div className="overflow-x-auto border border-slate-100 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50/75 text-slate-600 font-semibold border-b border-slate-100">
                        <th className="py-4 px-4 font-bold tracking-tight">Category</th>
                        <th className="py-4 px-4 text-center font-bold tracking-tight">Early Bird</th>
                        <th className="py-4 px-4 text-center font-bold tracking-tight">Regular</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {registrationFees.map((fee, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                          <td className="py-3.5 px-4 font-semibold text-slate-800 group-hover:text-[#1E3A5F] transition-colors leading-relaxed">
                            {fee.category}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="inline-block font-extrabold text-xs sm:text-sm px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                              {fee.earlyBird}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="inline-block font-extrabold text-xs sm:text-sm px-3 py-1 rounded-lg bg-[#1E3A5F]/5 text-[#1E3A5F] border border-slate-100">
                              {fee.regular}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                
              </div>
            </div>

          </div>
        </motion.div>

        {/* ── Section 5: Review Process & Quality Assurance ── */}
        <motion.div id="review-process" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Quality" title="Review Process & Quality Assurance" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto items-stretch">
            {/* Left: Review Policy & Criteria */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-6 justify-between" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                  <FaFileAlt className="text-[#1E3A5F]" />
                  Peer Review Policy
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                  ICCMIS-2026 follows a rigorous double-blind peer-review process to ensure publication quality and research integrity. Each submitted manuscript will be reviewed by at least two independent reviewers based on the following key metrics:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {[
                    "Originality",
                    "Technical Quality",
                    "Research Contribution",
                    "Clarity of Presentation",
                    "Relevance to Conference Themes",
                    "Practical Significance"
                  ].map((criteria, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                      <FaCheckCircle className="text-emerald-500 w-3.5 h-3.5 flex-shrink-0" />
                      <span>{criteria}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed pt-2">
                  The final acceptance decision will be made by the Technical Program Committee based on reviewer recommendations and conference quality standards.
                </p>
              </div>

              {/* Expected Stats Grid */}
              <div className="border-t border-slate-100 pt-6">
                <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
                  <FaChartBar className="text-[#1E3A5F]" />
                  Expected Conference Statistics
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { value: "250–350", label: "Paper Submissions" },
                    { value: "80–120", label: "Accepted Papers" },
                    { value: "30–35%", label: "Acceptance Rate" },
                    { value: "20–30%", label: "International Participation" },
                    { value: "60+", label: "Reviewers & TPC" },
                    { value: "2", label: "Min Reviews per Paper" }
                  ].map((stat, i) => (
                    <div key={i} className="bg-slate-50 rounded-xl p-2.5 text-center border border-slate-100">
                      <span className="block font-extrabold text-sm sm:text-base text-[#1E3A5F]">{stat.value}</span>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Quality Assurance Measures */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col gap-6" style={{ border: "1px solid rgba(30,58,95,0.08)" }}>
              <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                <FaShieldAlt className="text-[#1E3A5F]" />
                Quality Assurance Mechanism
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                ICCMIS-2026 is committed to maintaining high standards of academic quality, originality, and ethical publication practices. The conference executes the following verification filters:
              </p>
              <ul className="space-y-3.5">
                {qaMeasures.map((measure, i) => (
                  <li key={i} className="flex gap-3 text-xs sm:text-sm text-slate-600 leading-normal">
                    <span
                      className="flex-shrink-0 h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold"
                      style={{
                        background: "rgba(30,58,95,0.07)",
                        color: "#1E3A5F",
                        border: "1px solid rgba(30,58,95,0.12)"
                      }}
                    >
                      {i + 1}
                    </span>
                    <span>{measure}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 italic mt-auto pt-4 border-t border-slate-100">
                *Only high-quality papers meeting the conference review standards and ethical requirements will be considered for acceptance and presentation.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Section 6: AI-Generated Content Policy ── */}
        <motion.div id="ai-policy" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Policies" title="AI-Generated Content & Ethics Policy" />

          <div
            className="bg-white rounded-2xl p-6 sm:p-8 space-y-8 max-w-7xl mx-auto"
            style={{ border: "1px solid rgba(30,58,95,0.08)", boxShadow: "0 4px 24px rgba(30,58,95,0.04)" }}
          >
            {/* Header Info Banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start">
              <FaExclamationTriangle className="text-amber-500 text-2xl flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-900 text-sm sm:text-base">Important Notice on Academic Integrity</h4>
                <p className="text-xs sm:text-sm text-amber-800 leading-relaxed mt-1">
                  ICCMIS-2026 is committed to maintaining the highest standards of academic integrity, originality, and ethical publication practices. Authors submitting manuscripts must ensure that the submitted work is entirely original and written primarily through human intellectual contribution.
                </p>
              </div>
            </div>

            {/* AI Policy Columns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Col 1: Usage Guidelines */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 border-b pb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="h-3 w-1 bg-amber-500 rounded" />
                  AI Usage Guidelines
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  <li className="flex gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>The manuscript must represent original research work carried out by the authors.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>AI-generated text or machine-written content should not constitute the main body of the manuscript.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>AI tools may only be used for limited grammar correction or language refinement.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>Fabricated references, manipulated data, and automatically generated technical content are strictly prohibited.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>Authors are fully responsible for the authenticity and originality of submitted work.</span>
                  </li>
                </ul>
              </div>

              {/* Col 2: Detection & Requirements */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-800 border-b pb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                    <span className="h-3 w-1 bg-[#1E3A5F] rounded" />
                    Similarity & Detection
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 mt-3">
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      <span>All manuscripts undergo plagiarism checking & AI detection.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      <span><strong>Plagiarism Index:</strong> Must be below 15% (excluding references).</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      <span><strong>AI Text Similarity:</strong> Must be 0% or negligible.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      <span>Substantial AI content leads to rejection without review.</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 border-b pb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                    <span className="h-3 w-1 bg-[#1E3A5F] rounded" />
                    Ethical Declaration
                  </h4>
                  <p className="text-xs text-slate-500 mb-2 italic">By submitting, authors confirm that:</p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    <li className="flex gap-2">
                      <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>The manuscript represents original research work.</span>
                    </li>
                    <li className="flex gap-2">
                      <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>No AI-based writing systems generated the text.</span>
                    </li>
                    <li className="flex gap-2">
                      <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>All intellectual contributions belong to listed authors.</span>
                    </li>
                    <li className="flex gap-2">
                      <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>All data, references, and results are authentic & verifiable.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Col 3: Consequences & Copyright */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-800 border-b pb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                    <span className="h-3 w-1 bg-red-500 rounded" />
                    Policy Violations
                  </h4>
                  <p className="text-xs text-slate-500 mb-2">If plagiarism, AI-generation, fabrication, or ethical misconduct is found, the paper may be:</p>
                  <div className="bg-red-50 border border-red-100 rounded-xl p-3 space-y-1.5 text-xs text-red-800">
                    <p>&bull; Rejected immediately</p>
                    <p>&bull; Removed from proceedings</p>
                    <p>&bull; Reported to respective institutions</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 border-b pb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                    <span className="h-3 w-1 bg-[#1E3A5F] rounded" />
                    Copyright & Consent
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 mt-3">
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      {/* <span>Authors of accepted papers must submit the Springer copyright form and consent declaration.</span> */}
                    </li>
                    <li className="flex gap-2">
                      <span className="text-slate-400">•</span>
                      <span>Failure to comply with copyright requirements results in proceedings exclusion.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Publication Ethics Footer Panel */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wide flex items-center gap-2 mb-3">
                <FaGavel className="text-slate-600" />
                Publication Ethics & Anti-Plagiarism Policy
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                ICCMIS-2026 strictly follows ethical standards in publication and peer review. The conference strictly prohibits plagiarism, duplicate submissions, fabrication of results, improper authorship, ethical misconduct, and AI-generated technical manuscripts. All papers will be evaluated using professional plagiarism detection and AI-content detection tools.
              </p>
            </div>

          </div>
        </motion.div>

        {/* ── Section 7: Publication, Indexing & Awards ── */}
        <motion.div id="publication-and-indexing" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Standards" title="Publication, Indexing & Awards" />

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Box 1: Publication Details + Indexing */}
            {/* Publications + Indexing */}
<div className="lg:col-span-2">
            <div
              className="bg-white p-6 rounded-2xl flex flex-col gap-3 justify-between font-sans"
              style={{ border: "1px solid rgba(30,58,95,0.08)" }}
            >
              <div>
                <h4 className="font-bold text-base text-[#0b0f19] flex items-center gap-2 border-b pb-2 mb-3">
                  <FaBookOpen className="text-[#1E3A5F] flex-shrink-0" />
                  Publication Details
                </h4>
                <section className="bg-white rounded-2xl shadow-lg border p-8">
  <div className="space-y-5">

    {publications.map((pub,index)=>(
        <div
            key={index}
            className="border rounded-xl p-5 hover:shadow-lg transition"
        >

            <h4 className="font-semibold text-lg text-[#1E3A5F]">
                {pub.title}
            </h4>

            <p className="text-sm text-gray-500 mb-2">
                {pub.publisher}
            </p>

            <p className="text-sm text-gray-700 leading-relaxed">
                {pub.description}
            </p>

            <a
                href={pub.link}
                target="_blank"
                className="inline-flex items-center mt-3 text-blue-600 font-medium hover:underline"
            >
                View Journal →
            </a>

        </div>
    ))}

</div>
</section>
              </div>
            </div>

            {/* Box 2: Indexing & Abstracting */}
            <div
              className="bg-white p-6 rounded-2xl flex flex-col gap-3 justify-between"
              style={{ border: "1px solid rgba(30,58,95,0.08)" }}
            >
              <div>
                <h4 className="font-bold text-base text-[#0b0f19] flex items-center gap-2 border-b pb-2 mb-3">
                  <FaShieldAlt className="text-[#1E3A5F] flex-shrink-0" />
                  Indexing & Abstracting
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                  The proceedings are expected to be indexed in leading databases and abstracting services including <strong>Scopus, EI Compendex, DBLP, INSPEC, SCImago, and Google Scholar.</strong>

                </p>
              </div>
            </div>
            </div>

            {/* Box 3: Best Paper Awards */}
            {/* Awards */}
<div className="lg:col-span-1">
            <div
              className="bg-gradient-to-br from-[#1E3A5F] via-[#172d4a] to-[#0b1e36] p-6 rounded-2xl flex flex-col gap-4 justify-between relative overflow-hidden group hover:shadow-2xl hover:shadow-[#1E3A5F]/20 transition-all duration-300"
              style={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
            >
              {/* Decorative background glow */}
              <div 
                className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-[#DDF344] opacity-[0.08] blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500" 
              />
              
              <div>
                <h4 
                  className="font-bold text-base flex items-center gap-2 border-b border-white/10 pb-3 mb-4"
                  style={{ color: "#ffffff" }}
                >
                  <FaTrophy className="text-[#DDF344] flex-shrink-0 w-5 h-5 animate-pulse" />
                  <span style={{ color: "#ffffff" }}>Best Paper Awards</span>
                </h4>
                
                <p 
                  className="text-xs sm:text-sm text-justify leading-relaxed mb-5"
                  style={{ color: "rgba(255, 255, 255, 0.85)" }}
                >
                  ICCMIS-2026 will recognize outstanding research contributions through prestigious awards during the valedictory session:
                </p>

                <div className="space-y-3">
                  {[
                    { label: "Best Research Paper Award", desc: "Recognizing outstanding technical contribution and methodology.", color: "#DDF344" },
                    { label: "Best Presentation Award", desc: "For excellent communication, structure, and slide presentation.", color: "#5B8DB8" },
                    { label: "Young Researcher Award", desc: "Encouraging young scholars under 35 with promising research.", color: "#34d399" }
                  ].map((award, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
                    >
                      <div className="mt-0.5 p-1.5 rounded-lg bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                        <FaMedal style={{ color: award.color }} className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block font-bold text-sm tracking-tight" style={{ color: "#ffffff" }}>
                          {award.label}
                        </span>
                        <span className="block text-[11px] mt-0.5 leading-normal" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
                          {award.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default function CallForPaperPage() {
  return (
    <div>
      <CallForPaperHero />
      <CallForPaperContent />
    </div>
  );
}
