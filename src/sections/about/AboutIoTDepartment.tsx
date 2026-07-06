"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const pic8 = "/assets/copics/conf8.JPG";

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

const missionItems = [
  "Foster an environment that develops skills for creating and implementing new ideas.",
  "Enhance questioning, observation, testing, analysis, and communication abilities.",
  "Deliver quality education integrating emerging technologies and research.",
  "Promote high standards of ethics, transparency, and accountability."
];

export const AboutAppliedSciencesDepartment = () => {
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
          style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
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
              <span className="text-sm md:text-base font-medium mt-2 block" style={{ color: "#0038c8" }}>
                Poornima Institute of Engineering and Technology (PIET), Jaipur
              </span>
            </h3>
            <div className="text-sm md:text-base leading-relaxed mb-8 space-y-5 text-justify" style={{ color: "#090B26", opacity: 0.72 }}>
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
                background: "rgba(72,73,248,0.02)",
                border: "1px solid rgba(72,73,248,0.06)",
                padding: "0.75rem",
              }}
            >
              <Image src={pic8} alt="Applied Sciences Faculty Meeting" width={400} height={280} className="w-full h-auto object-cover rounded-xl shadow-sm" priority />
            </div>
          </div>
        </motion.div>

        {/* Research Areas, Vision, Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Research Areas Card */}
          <motion.div
            className="rounded-2xl p-7 md:p-10 space-y-6"
            style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
              Major Research Areas
            </h3>
            <div className="h-px w-16 bg-[#ABC4FF] mb-6" />
            <ul className="grid grid-cols-1 gap-3.5">
              {researchAreas.map((ra, i) => (
                <li key={i} className="flex gap-2.5 text-sm font-medium" style={{ color: "#090B26", opacity: 0.8 }}>
                  <span className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0 bg-[#ABC4FF]" />
                  {ra}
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
                Vision of the Department
              </h3>
              <div className="h-px w-16 bg-[#DDF344]" />
              <p className="text-sm md:text-base leading-relaxed text-justify font-medium italic" style={{ color: "#090B26", opacity: 0.72 }}>
                &ldquo;To create knowledge-based society with scientific temper through cutting-edge technologies, innovative research and to become a valuable resource for enriching mankind.&rdquo;
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-xl md:text-2xl" style={{ color: "#0b0f19" }}>
                Mission of the Department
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
