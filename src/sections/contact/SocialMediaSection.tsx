"use client";
import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

export const SocialMediaSection = () => (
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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase mb-4 shadow-sm" style={{ background: "linear-gradient(135deg, rgba(72,73,248,0.06), rgba(171,196,255,0.08))", border: "1px solid rgba(72,73,248,0.18)", color: "#4849F8" }}>
          Stay Connected
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4849F8] to-[#0b0f19]">
            Follow Us
          </span>
        </h2>
        <p className="text-lg text-[#0b0f19]/70 leading-relaxed max-w-2xl mx-auto mt-5">
          Stay updated with the latest conference news, announcements, and networking opportunities through our social media channels.
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="flex flex-wrap gap-6 justify-center">
          {[
            { icon: FaFacebook, name: "Facebook", color: "#1877F2", href: "https://www.facebook.com/PoornimaInstitute/" },
            { icon: FaTwitter, name: "Twitter", color: "#1DA1F2", href: "https://x.com/piet_jaipur" },
            { icon: FaLinkedin, name: "LinkedIn", color: "#0A66C2", href: "https://www.linkedin.com/school/poornima-group-of-colleges" },
            { icon: FaInstagram, name: "Instagram", color: "#E4405F", href: "https://www.instagram.com/piet_jaipur" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="group bg-white rounded-2xl border border-[#4849F8]/5 p-6 transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(72,73,248,0.08)] hover:-translate-y-2 hover:border-[#4849F8]/15"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 shadow-sm border border-transparent group-hover:border-black/5" style={{ backgroundColor: `${social.color}10` }}>
                <social.icon className="w-8 h-8 transition-colors duration-300" style={{ color: social.color }} />
              </div>
              <p className="text-center text-sm font-semibold text-[#0b0f19]/80 group-hover:text-[#4849F8] transition-colors">
                {social.name}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </section>
);
