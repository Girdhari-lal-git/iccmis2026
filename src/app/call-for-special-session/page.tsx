"use client";
import { motion } from "framer-motion";
import { FaFileAlt, FaUniversity, FaUserTie, FaCheckCircle, FaUsers } from "react-icons/fa";

// SpecialSessionHero Component
const SpecialSessionHero = () => {
  return (
    <section
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{
        minHeight: "52vh",
        background: "linear-gradient(135deg, #070924 0%, #0A0D3A 55%, #001a70 100%)",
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
              maxWidth: "50rem",
            }}
          >
            Call for
            <br />
            Special Sessions
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;A forum for focused discussions on new topics or innovative applications&rdquo;
          </motion.p>

          {/* Download Proposal Button */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <a
              href="/assets/special-session-proposal.docx"
              download="Special_Session_Proposal_ICCMIS2026.docx"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-sm tracking-wide transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(171,196,255,0.18), rgba(221,243,68,0.18))",
                border: "1px solid rgba(171,196,255,0.5)",
                color: "#e0f4fd",
                boxShadow: "0 0 18px rgba(171,196,255,0.15)",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "linear-gradient(135deg, rgba(171,196,255,0.32), rgba(221,243,68,0.28))";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 28px rgba(171,196,255,0.30)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "rgba(171,196,255,0.85)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "linear-gradient(135deg, rgba(171,196,255,0.18), rgba(221,243,68,0.18))";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 18px rgba(171,196,255,0.15)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "rgba(171,196,255,0.5)";
              }}
            >
              {/* Download icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
                style={{ color: "#ABC4FF" }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Proposal Template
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
          background: "linear-gradient(135deg, #0A0D3A 30%, #0038c8 70%, #ABC4FF 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
      {desc && (
        <p className="mt-3 mx-auto text-base" style={{ color: "#090B26", opacity: 0.6, maxWidth: "40rem", lineHeight: 1.75 }}>
          {desc}
        </p>
      )}
      <div className="mx-auto mt-4 h-px w-16" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
    </div>
  );
}

// SpecialSessionContent Component
const SpecialSessionContent = () => {
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  const accountDetails = [
    { label: "Account Name", value: "POORNIMA INSTITUTE PART TWO" },
    { label: "Account Number", value: "50200067728688" },
    { label: "Bank Name", value: "HDFC BANK LTD." },
    { label: "Branch", value: "F-129 RIICO INDUSTRIAL AREA SITAPURA, JAIPUR" },
    { label: "IFSC Code", value: "HDFC0003873" },
    { label: "SWIFT Code", value: "HDFCINBBXXX" }
  ];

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
            "linear-gradient(rgba(72,73,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(72,73,248,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-20 flex flex-col gap-24 max-w-7xl mx-auto">

        {/* Intro Section */}
        <motion.div variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionHeading label="Focus Area" title="Special Session Proposals" />
          <div
            className="max-w-4xl mx-auto rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          >
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              Special Session organization is highly encouraged. The goal of these sessions is to provide a forum for focused discussions on emerging topics, mathematical innovations, computational methodologies, or specialized intelligent applications.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-justify text-slate-700">
              Proposers are invited to submit their session proposal template containing details of the session theme, target areas, and expected organizers. Multiple proposals addressing similar topics will be reviewed, and if approved, will be accommodated in different slots over the conference period.
            </p>
          </div>
        </motion.div>

        {/* Submission Guidelines */}
        <motion.div variants={fadeUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionHeading label="Proposals" title="Guidelines & Organizer Benefits" />
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">

            {/* Requirements Card */}
            <div
              className="rounded-2xl p-7 md:p-8 space-y-6"
              style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
            >
              <h3 className="font-bold text-lg mb-4 text-[#0A0D3A] flex items-center gap-2">
                <FaUserTie className="text-[#4849F8]" />
                Organizer Requirements
              </h3>
              <ul className="space-y-4">
                {[
                  "A minimum of 10 registered papers is required to sustain an approved special session.",
                  "One paper registration fee is fully waived for the session organizer.",
                  "Session organizers have full authority in soliciting, coordinating reviews, and selecting papers under the final oversight of the conference Technical Program Committee.",
                  "Each session is limited to a maximum of 3 co-organizers.",
                  "Organizers will be formally designated as Session Chairs / Co-Chairs in the proceedings and program booklet."
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-600 leading-normal">
                    <span className="h-1.5 w-1.5 rounded-full mt-1.5 bg-[#ABC4FF] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bank Details Card */}
            <div
              className="rounded-2xl p-7 md:p-8 space-y-5"
              style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
            >
              <div className="flex items-center gap-3">
                <FaUniversity className="w-5 h-5 text-[#4849F8]" />
                <h3 className="font-bold text-lg text-[#0A0D3A]">RTGS / Bank Details</h3>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-100">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <tbody>
                    {accountDetails.map((row, i) => (
                      <tr
                        key={i}
                        className="border-b last:border-0 border-slate-100"
                        style={{
                          background: i % 2 === 0 ? "rgba(72,73,248,0.01)" : "#ffffff",
                        }}
                      >
                        <td className="py-2.5 px-3 font-semibold text-slate-600 whitespace-nowrap">
                          {row.label}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-800 font-medium break-all">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs italic text-slate-400">
                *Please share the transaction receipt with the organizing committee after completing payment.
              </p>
            </div>

          </div>
        </motion.div>

        {/* Invited Speakers & Final Step */}
        <motion.div variants={fadeUp(0.2)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionHeading label="Invited Papers" title="Selection of Invited Speakers" />
          <div
            className="max-w-4xl mx-auto rounded-2xl p-7 md:p-10"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          >
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50 text-blue-600 border border-blue-100">
                  <span className="font-bold text-sm">1</span>
                </div>
                <p className="text-sm text-slate-600 leading-normal" style={{ alignSelf: 'center' }}>
                  Each special session will consist of a minimum of 10 papers, including invited papers and contribution papers related to the session theme.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-purple-50 text-purple-600 border border-purple-100">
                  <span className="font-bold text-sm">2</span>
                </div>
                <p className="text-sm text-slate-600 leading-normal" style={{ alignSelf: 'center' }}>
                  A session chair or co-chair can make an invitation for a paper. An invited paper is expected to present a significant contribution or a comprehensive review of state-of-the-art topics.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50 text-blue-600 border border-blue-100">
                  <span className="font-bold text-sm">3</span>
                </div>
                <p className="text-sm text-slate-600 leading-normal" style={{ alignSelf: 'center' }}>
                  All invited papers must follow the same review process as regular submissions and must conform to the Springer formatting instructions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default function CallForSpecialSessionPage() {
  return (
    <div>
      <SpecialSessionHero />
      <SpecialSessionContent />
    </div>
  );
}
