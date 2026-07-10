"use client";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export const ContactInfoSection = () => (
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

    <div className="container px-4 relative z-10">
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Location Card */}
        <motion.div
          className="group relative bg-white rounded-3xl border border-[#0b0f19]/10 p-8 text-center transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(11,15,25,0.08)] hover:-translate-y-2 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f19]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#0b0f19]/5 to-transparent flex items-center justify-center border border-[#0b0f19]/10 group-hover:border-[#0b0f19]/25 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0b0f19] to-[#1e293b] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(11,15,25,0.2)] transition-all duration-500">
               <FaMapMarkerAlt className="w-8 h-8 text-white transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#0b0f19] mb-4 tracking-tight group-hover:text-[#0b0f19] transition-colors duration-300">Conference Venue</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#0b0f19]/20 to-transparent mx-auto mb-6" />
          
          <p className="relative text-base text-[#0b0f19]/70 leading-relaxed font-medium">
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
          className="group relative bg-white rounded-3xl border border-[#0b0f19]/10 p-8 text-center transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(11,15,25,0.08)] hover:-translate-y-2 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f19]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#0b0f19]/5 to-transparent flex items-center justify-center border border-[#0b0f19]/10 group-hover:border-[#0b0f19]/25 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0b0f19] to-[#1e293b] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(11,15,25,0.2)] transition-all duration-500">
               <FaEnvelope className="w-8 h-8 text-white transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#0b0f19] mb-4 tracking-tight group-hover:text-[#0b0f19] transition-colors duration-300">Email Address</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#0b0f19]/20 to-transparent mx-auto mb-6" />

          <p className="relative text-base text-[#0b0f19]/70 mb-4 font-medium">
            For all conference related inquiries:
          </p>
         <div className="relative flex flex-col gap-3">

  {/* Email */}
  <div>
    <p className="text-sm text-gray-500 font-medium">Email</p>
    <a
      href="mailto:iccmis.2026@poornima.org"
      className="text-lg text-[#0b0f19] hover:text-[#4849F8] hover:underline font-bold transition-all"
    >
      iccmis.2026@poornima.org
    </a>
  </div>

  {/* Contact Person 1 */}
  <div>
    <p className="text-sm text-gray-500 font-medium">Conference Coordinator</p>
    <a
      href="tel:+918829090755"
      className="text-base font-semibold text-[#0b0f19] hover:text-[#4849F8] transition-all"
    >
      Dr. Mahak Bhatia &nbsp; | &nbsp; +91 88290 90755
    </a>
  </div>

  {/* Contact Person 2 */}
  <div>
    <p className="text-sm text-gray-500 font-medium">Organizing Secretary</p>
    <a
      href="tel:+919671511106"
      className="text-base font-semibold text-[#0b0f19] hover:text-[#4849F8] transition-all"
    >
      Dr. Ashwini Kumar &nbsp; | &nbsp; +91 96715 11106
    </a>
  </div>

</div>
        </motion.div>

        {/* Phone Card */}
        <motion.div
          className="group relative bg-white rounded-3xl border border-[#0b0f19]/10 p-8 text-center transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(11,15,25,0.08)] hover:-translate-y-2 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f19]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#0b0f19]/5 to-transparent flex items-center justify-center border border-[#0b0f19]/10 group-hover:border-[#0b0f19]/25 group-hover:scale-110 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0b0f19] to-[#1e293b] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(11,15,25,0.2)] transition-all duration-500">
               <FaPhone className="w-8 h-8 text-white transition-colors duration-300" />
            </div>
          </div>
          
          <h3 className="relative text-2xl font-bold text-[#0b0f19] mb-4 tracking-tight group-hover:text-[#0b0f19] transition-colors duration-300">Phone Number</h3>
          
          <div className="relative h-px w-12 bg-gradient-to-r from-transparent via-[#0b0f19]/20 to-transparent mx-auto mb-6" />

          <p className="relative text-base text-[#0b0f19]/70 mb-4 font-medium">
            Call us for immediate assistance:
          </p>
          <div className="relative flex flex-col gap-2">
            <a
              href="tel:+919785487195"
              className="text-lg text-[#0b0f19] hover:underline font-bold transition-all"
            >
              +91-9785487195
            </a>
            <a
              href="tel:+917908498707"
              className="text-lg text-[#0b0f19] hover:underline font-bold transition-all"
            >
              +91-7908498707
            </a>
            <a
              href="tel:+919887838292"
              className="text-lg text-[#0b0f19] hover:underline font-bold transition-all"
            >
              +91-9887838292
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
