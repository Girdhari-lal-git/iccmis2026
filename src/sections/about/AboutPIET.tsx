"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const pic9 = "/assets/confg/pic9.webp";
const pic10 = "/assets/confg/pic10.jpg";

const highlights = [
  "Established in 2007",
  "Autonomous Institution",
  "AICTE Approved",
  "Affiliated to RTU, Kota",
  "NBA Accredited Programs",
  "NAAC Accredited Institution (Grade 'A')",
  "Strong Industry-Academia Collaboration",
  "Advanced Research Laboratories",
  "Smart Campus Infrastructure",
  "Innovation & Startup Ecosystem",
  "Excellent Placement Support"
];

const missionItems = [
  "To provide an environment that will allow students and faculty members to be skilled in creation and implementation of new ideas.",
  "To provide a platform to improve questioning, observing, testing, analyzing and communication skills.",
  "To provide qualitative education and generate new knowledge with integration of emerging technologies and research.",
  "To promote high standards of potential ethics, transparency and accountability."
];

export const AboutPIET = () => {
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

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FDFDF6 0%, #FDFDF6 50%, #ffffff 100%)" }}
    >
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-16">
        <motion.div
          className="rounded-2xl p-7 md:p-10 flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto items-start mb-12"
          style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Image Section */}
          <div className="lg:w-[35%] w-full mt-7">
            <div
              className="rounded-2xl overflow-hidden w-full space-y-4"
              style={{
                background: "rgba(72,73,248,0.02)",
                border: "1px solid rgba(72,73,248,0.06)",
                padding: "0.75rem",
              }}
            >
              <Image src={pic9} alt="PIET Institute" width={650} height={480} className="w-full h-auto object-cover rounded-xl shadow-sm" priority />
              <Image src={pic10} alt="PIET Campus" width={650} height={480} className="w-full h-auto object-cover rounded-xl shadow-sm" priority />
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:w-[65%] w-full">
            <h3
              className="font-bold leading-tight mb-6"
              style={{
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                color: "#0b0f19",
                letterSpacing: "-0.01em",
              }}
            >
              About Poornima Institute of Engineering and Technology (PIET)
            </h3>
            <div className="text-sm md:text-base leading-relaxed mb-8 space-y-5 text-justify" style={{ color: "#090B26", opacity: 0.72 }}>
              <p>
                Poornima Institute of Engineering & Technology (PIET), established in 2007, is one of Rajasthan&apos;s leading autonomous engineering institutions, accredited by NAAC with Grade &apos;A&apos;, approved by AICTE, recognized under Section 2(f) of the UGC Act, and affiliated with Rajasthan Technical University, Kota. The institute has been granted autonomous status from the academic session 2025-26 and has also been conferred Associate Membership (Autonomous College) of the Association of Indian Universities (AIU) with effect from 19 August 2025.
              </p>
              <p>
                PIET is widely recognized for its commitment to academic excellence, innovation, research, and industry engagement through initiatives such as the AICTE-sponsored IDEA Lab, Institution&apos;s Innovation Council (IIC), Centres of Excellence, and a vibrant innovation ecosystem. The institute has earned notable recognition in national and international rankings, including achievements in QS rankings, CII industry-linked performance assessments, and innovation-driven institutional evaluations.
              </p>
              <p>
                As an institution dedicated to excellence in higher education, PIET has consistently promoted faculty development, administrative capacity building, outcome-based education, research and innovation, entrepreneurship, digital transformation, and quality assurance practices. The institute regularly organizes Faculty Development Programmes, workshops, conferences, leadership training sessions, research capacity-building activities, and industry-academia engagement programmes that contribute significantly to institutional growth and professional development.
              </p>
              <p>
                With state-of-the-art infrastructure, ICT-enabled academic facilities, experienced faculty members, strong leadership support, established quality assurance mechanisms, and extensive collaborations with industry and academic institutions.
              </p>
            </div>
            <a
              href="https://piet.poornima.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95"
              style={{
                background: "#ABC4FF",
                color: "white",
                boxShadow: "0 4px 20px rgba(171,196,255,0.3)",
              }}
            >
              Visit Institute Website
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Highlights, Vision, Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Highlights Card */}
          <motion.div
            className="rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
              Institute Highlights
            </h3>
            <div className="h-px w-16 bg-[#ABC4FF] mb-6" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((hl, i) => (
                <li key={i} className="flex gap-2.5 text-sm font-medium" style={{ color: "#090B26", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0 bg-[#ABC4FF]" />
                  {hl}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vision & Mission Card */}
          <motion.div
            className="rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-4">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Vision of the Institute
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <p className="text-sm md:text-base leading-relaxed text-justify font-medium italic" style={{ color: "#090B26", opacity: 0.72 }}>
                &ldquo;To create knowledge-based society with scientific temper through cutting-edge technologies, innovative research and to become a valuable resource for enriching mankind.&rdquo;
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Mission of the Institute
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <ul className="space-y-3">
                {missionItems.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-justify" style={{ color: "#090B26", opacity: 0.8 }}>
                    <span className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0 bg-[#DDF344]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
