"use client";
import { motion } from "framer-motion";
import { FaPlane, FaHotel, FaShieldAlt, FaMapMarkedAlt, FaTrain, FaDollarSign } from "react-icons/fa";

const reasons = [
  {
    icon: <FaTrain className="w-5 h-5 text-[#ABC4FF]" />,
    title: "Excellent Connectivity",
    desc: "Seamless air, rail, and road network connecting Jaipur to major Indian cities."
  },
  {
    icon: <FaPlane className="w-5 h-5 text-[#DDF344]" />,
    title: "International Airport Access",
    desc: "Direct flight connectivity to international hubs and national destinations."
  },
  {
    icon: <FaHotel className="w-5 h-5 text-[#ABC4FF]" />,
    title: "Modern Conference Venues",
    desc: "Equipped with state-of-the-art convention centers and premium business hotels."
  },
  {
    icon: <FaShieldAlt className="w-5 h-5 text-[#DDF344]" />,
    title: "Safe & Welcoming Environment",
    desc: "Renowned for its safety, hospitality, and traditional values of guest service."
  },
  {
    icon: <FaMapMarkedAlt className="w-5 h-5 text-[#ABC4FF]" />,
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

export const HostCitySection = () => {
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
          backgroundImage: "linear-gradient(#4849F8 1px, transparent 1px), linear-gradient(90deg, #4849F8 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-16 flex flex-col gap-16 max-w-7xl mx-auto">
        
        {/* Jaipur Intro */}
        <motion.div
          className="rounded-2xl p-7 md:p-10"
          style={{ background: "#ffffff", border: "1px solid rgba(72,73,248,0.09)", boxShadow: "0 4px 24px rgba(72,73,248,0.08)" }}
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="flex-1">
              <span className="text-[#4849F8]/70 text-xs font-semibold tracking-[0.2em] uppercase block mb-3">Host City</span>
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
            <div className="w-full lg:w-[40%] flex justify-center">
              <div className="bg-gradient-to-br from-[#4849F8] to-[#183EC2] text-white p-8 rounded-2xl shadow-xl w-full text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
                <h4 className="text-xl font-bold mb-3">UNESCO Heritage</h4>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  Jaipur was inscribed as a World Heritage Site by UNESCO in 2019 for its outstanding urban planning and architectural excellence.
                </p>
                <div className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Golden Triangle Circuit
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 border border-[#4849F8]/5 hover:border-[#4849F8]/15 hover:shadow-lg transition-all duration-300"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {attractions.map((a, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative overflow-hidden"
                variants={fadeInUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#ABC4FF] to-[#DDF344]" />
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
