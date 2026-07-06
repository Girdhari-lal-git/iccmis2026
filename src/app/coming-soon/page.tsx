"use client";
import { motion } from "framer-motion";
import { FaReact } from "react-icons/fa";

export default function ComingSoon() {
  return (
    <div>
      
      <section className="min-h-[85vh] flex items-center justify-center bg-white">
        <div className="text-center">
          {/* React Icon */}
          <motion.div
            className="mb-8"
            animate={{ 
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <FaReact className="w-24 h-24 text-[#4849F8] mx-auto" />
          </motion.div>

          {/* Coming Soon Text */}
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-[#090B26] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Coming Soon
          </motion.h1>

          <motion.p 
            className="text-[#090B26]/70 text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            We&apos;re working on something amazing!
          </motion.p>

          {/* Back to Home Button */}
          <motion.a
            href="/"
            className="bg-gradient-to-r from-[#4849F8] to-[#183EC2] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to Home
          </motion.a>
        </div>
      </section>
    </div>
  );
}