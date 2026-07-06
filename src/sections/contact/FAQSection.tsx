"use client";
import { motion } from "framer-motion";
import { FaQuestionCircle } from "react-icons/fa";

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

export const FAQSection = () => (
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

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="group bg-white rounded-3xl border border-[#4849F8]/5 p-8 transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(72,73,248,0.08)] hover:-translate-y-2 hover:border-[#4849F8]/15"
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
