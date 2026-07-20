"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaPlane, FaHotel, FaShieldAlt, FaMapMarkedAlt, FaTrain, FaDollarSign, FaGlobe } from "react-icons/fa";

// Assets paths
const cylinderImagePath = "/assets/cylinder.png";
const cogImagePath = "/assets/cog.png";
const pic9 = "/assets/confg/pic9.webp";
const pic10 = "/assets/confg/pic10.jpg";
const pic8 = "/assets/copics/conf8.JPG";

// AboutHero Component
const AboutHero = () => {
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
      className="relative w-full flex flex-col items-center justify-center overflow-hidden"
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
            About the Conference
          </motion.h1>

          <motion.h2
            className="max-w-4xl text-white/80 text-lg sm:text-xl md:text-2xl font-medium px-4 leading-relaxed mb-6 text-center"
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            1st International Conference on Computational Mathematics and Intelligent Systems (ICCMIS-2026)
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;Bridging Innovation and Excellence in Technology&rdquo;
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

// AboutIntro Component
const stats = [
  {
    number: "4",
    label: "Conference Tracks",
    description: "Specialized research areas",
    id: 1
  },
  // {
  //   number: "15",
  //   label: "Keynote Speakers",
  //   description: "Distinguished experts",
  //   id: 2
  // },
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

const AboutIntro = () => {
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
      boxShadow: "0 20px 40px rgba(30,58,95, 0.15)",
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
            "linear-gradient(rgba(30,58,95,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,95,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-20 flex flex-col gap-24">
        {/* <div className="text-center">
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
            About ICCMIS-2026
          </h2>
          <p className="mt-3 mx-auto text-base" style={{ color: "#0b0f19", opacity: 0.6, maxWidth: "40rem", lineHeight: 1.75 }}>
            1st International Conference on Computational Mathematics and Intelligent Systems
          </p>
          <div className="mx-auto mt-4 h-px w-16" style={{ background: "linear-gradient(90deg,#1E3A5F,#DDF344)" }} />
        </div> */}

        <motion.div
          className="max-w-4xl mx-auto rounded-2xl p-7 md:p-10 space-y-7"
          style={{ background: "#ffffff", border: "1px solid rgba(30,58,95,0.09)", boxShadow: "0 4px 24px rgba(30,58,95,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="text-sm md:text-base leading-relaxed text-justify space-y-5" style={{ color: "#0b0f19", opacity: 0.72 }}>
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

        {/* Objectives Section - Bento grid border design */}
        <div className="max-w-4xl mx-auto border border-brand-neon/15 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-neon/15 shadow-xl shadow-brand-neon/5">
          <motion.div
            className="p-8 sm:p-10 bg-white"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl mb-6" style={{ color: "#0b0f19" }}>
              Conference Objectives
            </h3>
            <ul className="space-y-4">
              {objectives.slice(0, 3).map((obj, i) => (
                <li key={i} className="flex gap-3 text-sm md:text-base text-justify" style={{ color: "#0b0f19", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-2 flex-shrink-0 bg-[#1E3A5F]" />
                  {obj}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            className="p-8 sm:p-10 bg-white"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl mb-6 md:invisible" style={{ color: "#0b0f19" }}>
              Objectives Continued
            </h3>
            <ul className="space-y-4 md:mt-2">
              {objectives.slice(3).map((obj, i) => (
                <li key={i} className="flex gap-3 text-sm md:text-base text-justify" style={{ color: "#0b0f19", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-2 flex-shrink-0 bg-[#1E3A5F]" />
                  {obj}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats Section - Grid border design */}
        <div className="mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden max-w-6xl mx-auto shadow-xl shadow-brand-neon/5">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                className="flex flex-col items-center justify-center p-8 text-center bg-white transition-all duration-300 hover:bg-slate-50/60"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
              >
                <div
                  className="text-5xl md:text-6xl font-bold mb-3"
                  style={{ color: index % 2 === 0 ? "#1E3A5F" : "#DDF344" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm font-semibold leading-tight mb-1" style={{ color: "#0b0f19" }}>
                  {stat.label}
                </div>
                <div className="text-xs text-[#0b0f19]/50">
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

// AboutPIET Component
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

const pietMissionItems = [
  "To provide an environment that will allow students and faculty members to be skilled in creation and implementation of new ideas.",
  "To provide a platform to improve questioning, observing, testing, analyzing and communication skills.",
  "To provide qualitative education and generate new knowledge with integration of emerging technologies and research.",
  "To promote high standards of potential ethics, transparency and accountability."
];

const AboutPIET = () => {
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
          style={{ background: "#ffffff", border: "1px solid rgba(30,58,95,0.09)", boxShadow: "0 4px 24px rgba(30,58,95,0.08)" }}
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
                background: "rgba(30,58,95,0.02)",
                border: "1px solid rgba(30,58,95,0.06)",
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
            <div className="text-sm md:text-base leading-relaxed mb-8 space-y-5 text-justify" style={{ color: "#0b0f19", opacity: 0.72 }}>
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
              href="https://poornimainstitute.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95"
              style={{
                background: "#1E3A5F",
                color: "white",
                boxShadow: "0 4px 20px rgba(30,58,95,0.3)",
              }}
            >
              Visit Institute Website
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Highlights, Vision, Mission Grid - Grid border design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden max-w-7xl mx-auto shadow-xl shadow-brand-neon/5 animate-fade-in">
          {/* Highlights Card */}
          <motion.div
            className="p-8 sm:p-10 space-y-6 bg-white"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
              Institute Highlights
            </h3>
            <div className="h-px w-16 bg-[#1E3A5F] mb-6" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((hl, i) => (
                <li key={i} className="flex gap-2.5 text-sm font-medium" style={{ color: "#0b0f19", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0 bg-[#1E3A5F]" />
                  {hl}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vision & Mission Card */}
          <motion.div
            className="p-8 sm:p-10 space-y-6 bg-white"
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
              <p className="text-sm md:text-base leading-relaxed text-justify font-medium italic" style={{ color: "#0b0f19", opacity: 0.72 }}>
                &ldquo;To create knowledge-based society with scientific temper through cutting-edge technologies, innovative research and to become a valuable resource for enriching mankind.&rdquo;
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Mission of the Institute
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <ul className="space-y-3">
                {pietMissionItems.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-justify" style={{ color: "#0b0f19", opacity: 0.8 }}>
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

// AboutAppliedSciencesDepartment Component
const researchAreas = [
  "Computational Mathematics and Scientific Computing",
  "Mathematical Modelling and Simulation",
  "Optimization Techniques and Operations Research",
  "Artificial Intelligence and Intelligent Systems",
  "Computational Intelligence and Machine Learning",
  "Data Science, Analytics, and Advanced Computing",
  "Secure and Intelligent Computing",
  "Computational Sciences and Engineering",
  "Intelligent Applications for Society and Industry",
  "Emerging Interdisciplinary Technologies"
];

const deptMissionItems = [
  "Foster an environment that develops skills for creating and implementing new ideas.",
  "Enhance questioning, observation, testing, analysis, and communication abilities.",
  "Deliver quality education integrating emerging technologies and research.",
  "Promote high standards of ethics, transparency, and accountability."
];

const AboutAppliedSciencesDepartment = () => {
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
      className="relative w-full overflow-hidden animate-fade-in"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
    >
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-16">
        <motion.div
          className="rounded-2xl p-7 md:p-10 flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto items-start mb-12"
          style={{ background: "#ffffff", border: "1px solid rgba(30,58,95,0.09)", boxShadow: "0 4px 24px rgba(30,58,95,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Content Section */}
          <div className="lg:w-[65%] w-full order-2 lg:order-1">
            <h3
              className="font-bold leading-tight mb-6"
              style={{
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                color: "#0b0f19",
                letterSpacing: "-0.01em",
              }}
            >
              About Department of Applied Sciences
              <br />
              <span className="text-sm md:text-base font-medium mt-2 block" style={{ color: "#1E3A5F" }}>
                Poornima Institute of Engineering and Technology (PIET), Jaipur
              </span>
            </h3>
            <div className="text-sm md:text-base leading-relaxed mb-8 space-y-5 text-justify" style={{ color: "#0b0f19", opacity: 0.72 }}>
              <p>
                The Department of Applied Sciences at Poornima Institute of Engineering and Technology (PIET), Jaipur, plays a pivotal role in strengthening the scientific, mathematical, and analytical foundations of engineering and technology education. The department comprises highly qualified and experienced faculty members from Mathematics, Physics, Chemistry, and allied disciplines who actively contribute to teaching, research, innovation, consultancy, and interdisciplinary collaborations.
              </p>
              <p>
                The department is committed to fostering academic excellence and promoting research-driven learning through a blend of theoretical knowledge and practical applications. It serves as a foundation for engineering education by equipping students with essential scientific principles, analytical thinking, computational skills, and problem-solving abilities required to address real-world challenges.
              </p>
              <p>
                The Department of Applied Sciences actively promotes research and innovation in emerging areas of science, mathematics, and technology. Faculty members are engaged in high-quality research, publications, funded projects, conferences, workshops, and collaborative activities with academic institutions, research organizations, and industries.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:w-[35%] w-full order-1 lg:order-2 mt-8">
            <div
              className="rounded-2xl overflow-hidden w-full space-y-4"
              style={{
                background: "rgba(30,58,95,0.02)",
                border: "1px solid rgba(30,58,95,0.06)",
                padding: "0.75rem",
              }}
            >
              <Image src={pic8} alt="Applied Sciences Faculty Meeting" width={400} height={280} className="w-full h-auto object-cover rounded-xl shadow-sm" priority />
            </div>
          </div>
        </motion.div>

        {/* Research Areas, Vision, Mission Grid - Grid border design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden max-w-7xl mx-auto shadow-xl shadow-brand-neon/5 animate-fade-in">
          {/* Research Areas Card */}
          <motion.div
            className="p-8 sm:p-10 space-y-6 bg-white"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
              Major Research Areas
            </h3>
            <div className="h-px w-16 bg-[#1E3A5F] mb-6" />
            <ul className="grid grid-cols-1 gap-3.5">
              {researchAreas.map((ra, i) => (
                <li key={i} className="flex gap-2.5 text-sm font-medium" style={{ color: "#0b0f19", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0 bg-[#1E3A5F]" />
                  {ra}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vision & Mission Card */}
          <motion.div
            className="p-8 sm:p-10 space-y-6 bg-white"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-4">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Vision of the Department
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <p className="text-sm md:text-base leading-relaxed text-justify font-medium italic" style={{ color: "#0b0f19", opacity: 0.72 }}>
                &ldquo;To create knowledge-based society with scientific temper through cutting-edge technologies, innovative research and to become a valuable resource for enriching mankind.&rdquo;
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Mission of the Department
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <ul className="space-y-3">
                {deptMissionItems.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-justify" style={{ color: "#0b0f19", opacity: 0.8 }}>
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

// HostCitySection Component
const reasons = [
  {
    icon: <FaTrain className="w-5 h-5 text-[#1E3A5F]" />,
    title: "Excellent Connectivity",
    desc: "Seamless air, rail, and road network connecting Jaipur to major Indian cities."
  },
  {
    icon: <FaPlane className="w-5 h-5 text-[#DDF344]" />,
    title: "International Airport Access",
    desc: "Direct flight connectivity to international hubs and national destinations."
  },
  {
    icon: <FaHotel className="w-5 h-5 text-[#1E3A5F]" />,
    title: "Modern Conference Venues",
    desc: "Equipped with state-of-the-art convention centers and premium business hotels."
  },
  {
    icon: <FaShieldAlt className="w-5 h-5 text-[#DDF344]" />,
    title: "Safe & Welcoming Environment",
    desc: "Renowned for its safety, hospitality, and traditional values of guest service."
  },
  {
    icon: <FaMapMarkedAlt className="w-5 h-5 text-[#1E3A5F]" />,
    title: "Rich Heritage Experience",
    desc: "Vibrant local bazaars, historic forts, palaces, and UNESCO heritage architecture."
  },
  {
    icon: <FaDollarSign className="w-5 h-5 text-[#DDF344]" />,
    title: "Affordable Stays & Travel",
    desc: "Wide range of budget-friendly accommodation and transit systems for participants."
  }
];

const attractions = [
  { name: "Amber Fort", desc: "A majestic hilltop fortress featuring classical Hindu style elements." },
  { name: "Hawa Mahal", desc: "The Palace of Winds, famous for its unique pink sandstone honeycomb facade." },
  { name: "City Palace", desc: "A gorgeous complex of courtyards, gardens, and museums in the city center." },
  { name: "Jantar Mantar", desc: "A UNESCO World Heritage site hosting ancient astronomical instruments." },
  { name: "Nahargarh Fort", desc: "Standing on the edge of the Aravalli Hills, offering panoramic views of the city." },
  { name: "Jal Mahal", desc: "A picturesque palace situated in the center of the Man Sagar Lake." }
];

const HostCitySection = () => {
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
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#1E3A5F 1px, transparent 1px), linear-gradient(90deg, #1E3A5F 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-16 flex flex-col gap-16 max-w-7xl mx-auto">

        {/* Jaipur Intro */}
        <motion.div
          className="rounded-2xl p-7 md:p-10"
          style={{ background: "#ffffff", border: "1px solid rgba(30,58,95,0.09)", boxShadow: "0 4px 24px rgba(30,58,95,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="flex-1">
              <span className="text-[#1E3A5F]/70 text-xs font-semibold tracking-[0.2em] uppercase block mb-3">Host City</span>
              <h3 className="font-bold text-2xl sm:text-3xl md:text-4xl text-[#0b0f19] mb-6">
                Explore Jaipur &ndash; The Pink City
              </h3>
              <div className="text-sm md:text-base leading-relaxed text-justify space-y-4 text-slate-700">
                <p>
                  Jaipur, popularly known as the &ldquo;Pink City of India,&rdquo; is the capital city of Rajasthan and one of the most renowned cultural and heritage destinations in the world. Recognized as a UNESCO World Heritage City, Jaipur is known for its historical monuments, architectural beauty, vibrant culture, traditional arts, and warm hospitality.
                </p>
                <p>
                  Jaipur offers an excellent blend of rich heritage and modern infrastructure, making it an ideal destination for international conferences, academic events, tourism, and global collaborations. The city forms an important part of the famous Golden Triangle Tourist Circuit of India along with Delhi and Agra and attracts millions of domestic and international visitors every year.
                </p>
              </div>
            </div>

            {/* Visual element / frame for Jaipur info */}
            <div className="w-full lg:w-[38%] flex justify-center">
              <div
                className="bg-gradient-to-br from-[#1E3A5F] via-[#122b4a] to-[#0b1e36] p-8 rounded-2xl shadow-xl w-full relative overflow-hidden border border-white/10 flex flex-col justify-between"
                style={{ minHeight: "280px" }}
              >
                {/* Decorative background shapes */}
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#DDF344]/5 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#1E3A5F]/20 rounded-full blur-2xl pointer-events-none" />

                <div>
                  {/* Badge */}
                  {/* <div 
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-5"
                    style={{
                      background: "rgba(221, 243, 68, 0.08)",
                      border: "1px solid rgba(221, 243, 68, 0.2)",
                      color: "#DDF344"
                    }}
                  >
                    <FaGlobe className="w-3.5 h-3.5" />
                    <span>UNESCO World Heritage</span>
                  </div> */}

                  <h4
                    className="text-2xl font-bold mb-3 tracking-tight leading-snug text-white"
                    style={{ color: "#ffffff" }}
                  >
                    UNESCO Heritage
                  </h4>

                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: "rgba(255, 255, 255, 0.8)" }}
                  >
                    Jaipur was inscribed as a World Heritage Site by UNESCO in 2019 for its outstanding urban planning, Vedic architecture, and architectural excellence.
                  </p>
                </div>

                {/* Footer Tag */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white/45">Circuit</span>
                  <div
                    className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider text-white"
                    style={{
                      background: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      color: "#ffffff"
                    }}
                  >
                    Golden Triangle Circuit
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Jaipur is Ideal Venue */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-bold text-xl md:text-3xl text-[#0b0f19] mb-3">
              Why Jaipur is an Ideal Venue for ICCMIS-2026
            </h3>
            <p className="text-sm text-slate-500">
              A perfect location that blends ease of logistics with an enriching cultural travel experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5">
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 transition-all duration-300 hover:bg-slate-50/60"
                variants={fadeInUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
                  {r.icon}
                </div>
                <h4 className="font-bold text-base text-[#0b0f19] mb-2">{r.title}</h4>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Major Attractions */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-bold text-xl md:text-3xl text-[#0b0f19] mb-3">
              Major Attractions in Jaipur
            </h3>
            <p className="text-sm text-slate-500">
              Participants attending ICCMIS-2026 will have the opportunity to experience the cultural richness and historical beauty of Rajasthan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5">
            {attractions.map((a, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 relative overflow-hidden transition-all duration-300 hover:bg-slate-50/60"
                variants={fadeInUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#1E3A5F] to-[#DDF344]" />
                <h4 className="font-bold text-lg text-[#0b0f19] mb-2">{a.name}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default function AboutPage() {
  return (
    <div>
      <AboutHero />
      <AboutIntro />
      <AboutPIET />
      <AboutAppliedSciencesDepartment />
      <HostCitySection />
    </div>
  );
}
