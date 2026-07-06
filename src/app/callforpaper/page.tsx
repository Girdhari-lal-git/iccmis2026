"use client";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaFileAlt, FaCheckCircle, FaExclamationTriangle, FaAward, FaChartBar } from "react-icons/fa";

// CallForPaperHero Component
const CallForPaperHero = () => {
  return (
    <section
      className="relative w-full flex items-center justify-center overflow-hidden"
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

      {/* Top accent line — matches navbar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(171,196,255,0.6), rgba(221,243,68,0.5), transparent)" }}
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
              background: "linear-gradient(135deg, rgba(171,196,255,0.18), rgba(221,243,68,0.18))",
              border: "1px solid rgba(171,196,255,0.4)",
              color: "#ABC4FF",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ABC4FF]" />
            ICCMIS-2026 · 30–31 October 2026, Jaipur
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-bold leading-tight"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              background: "linear-gradient(135deg, #ffffff 35%, #ABC4FF 65%, #DDF344 100%)",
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
              href="https://cmt3.research.microsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] hover:shadow-xl active:scale-95"
              style={{
                background: "#ABC4FF",
                color: "white",
                boxShadow: "0 4px 20px rgba(171,196,255,0.3)",
              }}
            >
              Submit via CMT
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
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
          background: "linear-gradient(135deg, rgba(72,73,248,0.07), rgba(171,196,255,0.10))",
          border: "1px solid rgba(72,73,248,0.18)",
          color: "#4849F8",
        }}
      >
        {label}
      </span>
      <h2
        className="font-bold leading-tight mt-2"
        style={{
          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          background: "linear-gradient(135deg, #4849F8 30%, #7688fa 70%, #ABC4FF 100%)",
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
      <div className="mx-auto mt-4 h-px w-16" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
    </div>
  );
}

// CallForPaperContent Component
const TEAL = "#ABC4FF";
const PURPLE = "#DDF344";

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
      "Optimization Models for Sustainable Resource Management",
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

const submissionSteps = [
  { num: "01", title: "Format & Length", body: "Recommended paper length: 10–12 pages. Must follow Springer guidelines using Word or LaTeX templates." },
  { num: "02", title: "Originality & AI Policy", body: "Plagiarism index must be below 15% (excluding references). AI-generated content similarity must be 0%." },
  { num: "03", title: "CMT Submission Portal", body: "Papers must be submitted online through the Microsoft CMT platform.", link: { label: "Microsoft CMT Portal", href: "https://cmt3.research.microsoft.com/" } },
  { num: "04", title: "Double-Blind Review", body: "Every paper is double-blind peer-reviewed by at least two independent reviewers." },
  { num: "05", title: "Camera-Ready File", body: "Upon acceptance, submit revised camera-ready source files, reviewer remarks, payment proof, and signed copyright forms." },
];

const CallForPaperContent = () => {
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  return (
    <div
      className="relative w-full overflow-hidden animate-fade-in"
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

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-20 flex flex-col gap-24 max-w-7xl mx-auto">

        {/* ── Section 1: Intro & Call for Papers ── */}
        <motion.div id="call-for-papers" variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionHeading label="Call for Papers" title="Submission Invitation" />

          <div
            className="rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          >
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              ICCMIS-2026 invites original, unpublished, and high-quality research papers from academicians, researchers, mathematicians, scientists, industry professionals, and students.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              Authors are encouraged to submit innovative research contributions, theoretical developments, mathematical models, computational methodologies, algorithmic innovations, experimental analyses, practical implementations, and review articles related to conference themes. All submitted papers must represent original work and should not be under consideration elsewhere.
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-7xl mx-auto">
            {tracksData.map((track, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 sm:p-8 flex flex-col hover:bg-slate-50/60 transition-all duration-300"
              >
                <h3 className="font-bold text-lg text-[#0b0f19] mb-4 border-b pb-3 flex items-center gap-2">
                  <span className="h-4 w-1 bg-[#ABC4FF] rounded-full inline-block" />
                  {track.title}
                </h3>
                <ul className="space-y-2.5 flex-grow">
                  {track.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex gap-2 text-xs sm:text-sm text-slate-600 leading-normal">
                      <span className="h-1.5 w-1.5 rounded-full mt-1.5 bg-[#DDF344] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Section 3: Submission Steps & Dates ── */}
        <motion.div variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Information" title="Guidelines & Important Dates" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-7xl mx-auto">
            {/* Guidelines Card (Left) */}
            <div className="lg:col-span-7 bg-white p-7 md:p-8 space-y-6">
              <h3 className="font-bold text-lg mb-4 text-[#0b0f19]">Submission Process</h3>
              <ol className="space-y-5">
                {submissionSteps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span
                      className="flex-shrink-0 h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{
                        background: i % 2 === 0 ? `${TEAL}18` : `${PURPLE}18`,
                        color: i % 2 === 0 ? TEAL : PURPLE,
                        border: `1px solid ${i % 2 === 0 ? TEAL : PURPLE}30`,
                      }}
                    >
                      {step.num}
                    </span>
                    <div>
                      <p className="text-sm font-semibold mb-1 text-[#0b0f19]">{step.title}</p>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{step.body}</p>
                      {step.link && (
                        <a
                          href={step.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold hover:underline mt-1 inline-block"
                          style={{ color: TEAL }}
                        >
                          {step.link.label} &rarr;
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Dates (Right) */}
            <div className="lg:col-span-5 bg-white p-7 md:p-8 flex flex-col gap-6">
              <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                <FaCalendarAlt className="text-[#4849F8]" />
                Important Dates
              </h3>
              <div className="space-y-3">
                {importantDates.map((d, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 py-2 px-3 rounded-lg border border-transparent"
                    style={{
                      background: d.highlight ? `${TEAL}10` : "rgba(72,73,248,0.02)",
                      border: d.highlight ? `1px solid ${TEAL}30` : "1px solid transparent",
                    }}
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: d.highlight ? TEAL : "rgba(72,73,248,0.25)" }} />
                      {d.label}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0038c8]" style={{ color: d.highlight ? TEAL : "#0038c8" }}>{d.date}</span>
                  </div>
                ))}
              </div>

              {/* Template Links */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="font-bold text-sm text-[#0b0f19]">Springer LNCS Formatting</h4>
                <p className="text-xs text-slate-500 leading-normal">
                  Manuscripts must be strictly formatted according to the Springer Lecture Notes in Computer Science (LNCS) guidelines.
                </p>
                <a
                  href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#4849F8] hover:underline block"
                >
                  Springer Author Guidelines Link &rarr;
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Section 4: Policies (Review, AI, Indexing, Ethics) ── */}
        <motion.div variants={fadeUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Policies" title="Review Policy & AI Guidelines" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-7xl mx-auto">
            {/* Peer Review Card */}
            <div className="bg-white p-6 sm:p-8 space-y-4">
              <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                <FaFileAlt className="text-[#4849F8]" />
                Peer Review Policy
              </h3>
              <p className="text-sm text-slate-600 text-justify leading-relaxed">
                ICCMIS-2026 follows a rigorous double-blind peer-review process to ensure publication quality and research integrity. Each submitted manuscript will be reviewed by at least two independent reviewers based on:
              </p>
              <ul className="space-y-2 ml-4">
                {["Originality & novelty", "Technical rigor and methodology", "Research contribution and clarity", "Relevance to conference tracks", "Practical significance and applications"].map((li, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                    <FaCheckCircle className="text-emerald-500 w-3.5 h-3.5 flex-shrink-0" />
                    {li}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 italic">
                *The final acceptance decision is made by the Technical Program Committee based on reviewer recommendations.
              </p>
            </div>

            {/* AI Policy Card */}
            <div className="bg-white p-6 sm:p-8 space-y-4">
              <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                <FaExclamationTriangle className="text-amber-500" />
                AI-Generated Content Policy
              </h3>
              <p className="text-sm text-slate-600 text-justify leading-relaxed">
                ICCMIS-2026 is committed to maintaining the highest standards of academic integrity. Submitted work must be written primarily through human intellectual contribution.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-800">
                <p>&bull; <strong>Plagiarism Index:</strong> Must be below 15% (excluding references).</p>
                <p>&bull; <strong>AI-generated Content:</strong> Must be 0% or negligible.</p>
                <p>&bull; AI tools may only be used for language/grammar refinement. Fabricated data or generated technical content is strictly prohibited.</p>
              </div>
              <p className="text-xs text-slate-500">
                Manuscripts violating these limits may be rejected immediately without review and reported to respective institutions if necessary.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Section 5: Publication, Indexing & Ethics ── */}
        <motion.div variants={fadeUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <SectionHeading label="Standards" title="Publication, Indexing & Ethics" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-7xl mx-auto">
            {/* Publication */}
            <div className="bg-white p-6 space-y-3">
              <h4 className="font-bold text-base text-[#0b0f19]">Springer Publication</h4>
              <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                Accepted and presented papers will be proposed for publication in Springer Lecture Notes in Computer Science (LNNS or CCIS) series, subject to Springer approval, quality peer-review, and template compliance.
              </p>
            </div>

            {/* Indexing */}
            <div className="bg-white p-6 space-y-3">
              <h4 className="font-bold text-base text-[#0b0f19]">Indexing & Abstracting</h4>
              <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                The proceedings are expected to be indexed in leading databases including <strong>Scopus, EI Compendex, DBLP, INSPEC, SCImago, and Google Scholar</strong>, subject to Springer indexing policies.
              </p>
            </div>

            {/* Ethics */}
            <div className="bg-white p-6 space-y-3">
              <h4 className="font-bold text-base text-[#0b0f19]">Publication Ethics</h4>
              <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
                The conference strictly prohibits plagiarism, duplicate submissions, fabrication of results, improper authorship, and ethical misconduct. Plagiarism detection tools will evaluate all submissions.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Section 6: Stats & Awards ── */}
        <motion.div variants={fadeUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-7xl mx-auto animate-fade-in">
            {/* Expected Stats */}
            <div className="bg-white p-6 sm:p-8 space-y-6">
              <h3 className="font-bold text-lg text-[#0b0f19] flex items-center gap-2">
                <FaChartBar className="text-[#4849F8]" />
                Expected Conference Statistics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "250–350", label: "Paper Submissions" },
                  { value: "80–120", label: "Accepted Papers" },
                  { value: "30–35%", label: "Acceptance Rate" },
                  { value: "20–30%", label: "International Participation" },
                  { value: "60+", label: "Reviewers & TPC Members" },
                  { value: "2", label: "Minimum Reviews per Paper" }
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                    <span className="block font-extrabold text-lg text-[#4849F8]">{stat.value}</span>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wide">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Paper Awards */}
            <div className="bg-gradient-to-br from-[#4849F8] to-[#183EC2] text-white p-6 sm:p-8 flex flex-col justify-center space-y-5">
              <h3 className="font-bold text-xl flex items-center gap-2">
                <FaAward className="text-[#ABC4FF] w-6 h-6" />
                Best Paper Awards
              </h3>
              <p className="text-sm text-white/90 leading-relaxed text-justify">
                ICCMIS-2026 will recognize outstanding research contributions through the following awards based on originality, technical quality, innovation, and presentation effectiveness:
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-center gap-2">&bull; Best Research Paper Award</li>
                <li className="flex items-center gap-2">&bull; Best Presentation Award</li>
                <li className="flex items-center gap-2">&bull; Young Researcher Award</li>
              </ul>
              <p className="text-xs text-white/70 italic">
                *Selected participants will receive certificates and recognition during the valedictory session.
              </p>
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
