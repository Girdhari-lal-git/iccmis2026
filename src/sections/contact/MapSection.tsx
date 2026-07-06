"use client";
import { motion } from "framer-motion";

export const MapSection = () => (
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

    <div className="container px-4 relative z-10">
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

      <motion.div
        className="mt-8 rounded-3xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(72,73,248,0.08)] border-4 border-[#4849F8]/5 max-w-6xl mx-auto"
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
  </section>
);
