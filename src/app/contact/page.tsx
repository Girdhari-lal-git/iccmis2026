"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaQuestionCircle } from "react-icons/fa";

// ContactHero Component
const ContactHero = () => {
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

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(171,196,255,0.6), rgba(221,243,68,0.5), transparent)" }}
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
            Contact Us
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;Have questions about ICCMIS-2026? We&apos;re here to help! Reach out to us for information about 
            submissions, registration, or general conference inquiries.&rdquo;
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

// ContactInfoSection Component
const ContactInfoSection = () => (
  <section
    className="py-16 md:py-24 relative overflow-hidden"
    style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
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

    <div className="container px-4 relative z-10 mx-auto max-w-7xl">
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5">
        {/* Location Card */}
        <motion.div
          className="group relative bg-white p-8 text-center transition-all duration-300 hover:bg-slate-50/60 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0, duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#ABC4FF]/5 to-[#DDF344]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#4849F8]/5 to-[#0A0D3A]/5 flex items-center justify-center border border-[#4849F8]/10 group-hover:border-[#ABC4FF]/30 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4849F8] to-[#0A0D3A] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(171,196,255,0.4)] transition-all duration-500">
               <FaMapMarkerAlt className="w-8 h-8 text-white group-hover:text-[#ABC4FF] transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#090B26] mb-4 tracking-tight group-hover:text-[#4849F8] transition-colors duration-300">Conference Venue</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#4849F8]/20 to-transparent mx-auto mb-6" />
          
          <p className="relative text-base text-[#090B26]/70 leading-relaxed font-medium">
            Poornima Institute of Engineering & Technology
            <br />
            ISI-2, RIICO Institutional Area
            <br />
            Sitapura, Jaipur - 302022
            <br />
            Rajasthan, India
          </p>
        </motion.div>

        {/* Email Card */}
        <motion.div
          className="group relative bg-white p-8 text-center transition-all duration-300 hover:bg-slate-50/60 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#ABC4FF]/5 to-[#DDF344]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#4849F8]/5 to-[#0A0D3A]/5 flex items-center justify-center border border-[#4849F8]/10 group-hover:border-[#ABC4FF]/30 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4849F8] to-[#0A0D3A] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(171,196,255,0.4)] transition-all duration-500">
               <FaEnvelope className="w-8 h-8 text-white group-hover:text-[#ABC4FF] transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#090B26] mb-4 tracking-tight group-hover:text-[#4849F8] transition-colors duration-300">Email Address</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#4849F8]/20 to-transparent mx-auto mb-6" />

          <p className="relative text-base text-[#090B26]/70 mb-4 font-medium">
            For all conference related inquiries:
          </p>
          <div className="relative flex flex-col gap-2">
            <a
              href="mailto:iccmis2026@poornima.org"
              className="text-lg text-[#4849F8] hover:text-[#ABC4FF] font-bold transition-all"
            >
              iccmis2026@poornima.org
            </a>
          </div>
        </motion.div>

        {/* Phone Card */}
        <motion.div
          className="group relative bg-white p-8 text-center transition-all duration-300 hover:bg-slate-50/60 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#ABC4FF]/5 to-[#DDF344]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#4849F8]/5 to-[#0A0D3A]/5 flex items-center justify-center border border-[#4849F8]/10 group-hover:border-[#ABC4FF]/30 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4849F8] to-[#0A0D3A] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(171,196,255,0.4)] transition-all duration-500">
               <FaPhone className="w-8 h-8 text-white group-hover:text-[#ABC4FF] transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#090B26] mb-4 tracking-tight group-hover:text-[#4849F8] transition-colors duration-300">Phone Number</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#4849F8]/20 to-transparent mx-auto mb-6" />

          <p className="relative text-base text-[#090B26]/70 mb-4 font-medium">
            Call us for immediate assistance:
          </p>
          <div className="relative flex flex-col gap-2">
            <a
              href="tel:+919785487195"
              className="text-lg text-[#4849F8] hover:text-[#ABC4FF] font-bold transition-all"
            >
              +91-9785487195
            </a>
            <a
              href="tel:+917908498707"
              className="text-lg text-[#4849F8] hover:text-[#ABC4FF] font-bold transition-all"
            >
              +91-7908498707
            </a>
            <a
              href="tel:+919887838292"
              className="text-lg text-[#4849F8] hover:text-[#ABC4FF] font-bold transition-all"
            >
              +91-9887838292
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// MapSection Component
const MapSection = () => (
  <section
    className="py-16 md:py-24 relative overflow-hidden"
    style={{ background: "linear-gradient(180deg, #FDFDF6 0%, #FDFDF6 50%, #ffffff 100%)" }}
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

    <div className="container px-4 relative z-10 mx-auto max-w-7xl">
      <div className="max-w-4xl mx-auto text-center mb-16 px-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4849F8] to-[#0A0D3A]">
            Find Us
          </span>
        </h2>
        <p className="text-lg text-[#090B26]/70 leading-relaxed max-w-2xl mx-auto mt-5">
          PIET is conveniently located in the RIICO Institutional Area, Sitapura, making it easily accessible from all parts of Jaipur.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5 max-w-6xl mx-auto">
        <motion.div
          className="bg-white p-1 flex justify-center w-full overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.1234567890123!2d75.8!3d26.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4c0e0e0e0e0%3A0x1234567890abcdef!2sPoornima%20Institute%20of%20Engineering%20%26%20Technology!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

// FAQSection Component
const faqs = [
  {
    question: "Is it a hybrid conference?",
    answer: "Yes, ICCMIS-2026 is organized in Hybrid Mode. Registered authors have the flexibility to present their research papers either virtually (online) or in-person at the campus."
  },
  {
    question: "What proceedings are the papers proposed for?",
    answer: "Accepted and presented papers will be proposed for publication in Springer Conference Proceedings Series (Lecture Notes in Networks and Systems - LNNS or CCIS), subject to meeting Springer's quality standards and approval."
  },
  {
    question: "What is the expected plagiarism threshold?",
    answer: "Manuscripts must be original. The plagiarism similarity index must be strictly under 15% (excluding references). In addition, AI-generated content similarity must be 0% or negligible."
  },
  {
    question: "When will registration details be shared?",
    answer: "The registration deadlines and fee rates (including early bird rates) are currently live and detailed on the Registration page of our website."
  },
  {
    question: "Whom should I contact for support?",
    answer: "For any technical support, paper queries, or registration issues, please contact the Conference Secretariat at our official email address: iccmis2026@poornima.org."
  }
];

const FAQSection = () => (
  <section
    className="py-16 md:py-24 relative overflow-hidden"
    style={{ background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)" }}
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

    <div className="container px-4 relative z-10 max-w-6xl mx-auto">
      <div className="max-w-4xl mx-auto text-center mb-16 px-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4849F8] to-[#0A0D3A]">
            Frequently Asked Questions
          </span>
        </h2>
        <p className="text-base sm:text-lg text-[#090B26]/70 leading-relaxed max-w-2xl mx-auto mt-5">
          Find quick answers to common questions about ICCMIS-2026. Can&apos;t find what you&apos;re looking for? Contact us directly.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden shadow-xl shadow-brand-neon/5">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className={`group bg-white p-8 transition-all duration-300 hover:bg-slate-50/60 flex flex-col justify-start ${
              index === faqs.length - 1 && faqs.length % 2 !== 0 ? "lg:col-span-2" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
          >
            <div className="flex items-start mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4849F8] to-[#183EC2] rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                <FaQuestionCircle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#090B26]">{faq.question}</h3>
            </div>
            <p className="text-sm sm:text-base text-[#090B26]/80 leading-relaxed ml-14">{faq.answer}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoSection />
      <MapSection />
      <FAQSection />
    </>
  );
}
