"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// Using direct public paths
const arrowRightPath = "/assets/arrow-right.svg";
const ktlogoPath = "/assets/ktlogo.png";

// Team member data
const teamMembers = [
  {
    id: 1,
    name: "Mr. Hari Singh Shekhawat",
    role: "Director (Infrastructure)",
    bio: "Poornima Group, Jaipur",
    image: ktlogoPath
  },
  {
    id: 2,
    name: "Mr. MKM Shah",
    role: "Director (Admin & Finance)",
    bio: "Poornima Group, Jaipur",
    image: ktlogoPath
  },
  {
    id: 3,
    name: "Deepak Mathur",
    role: "Honorary Chair",
    bio: "",
    image: ktlogoPath
  },
  {
    id: 4,
    name: "Prof. (Dr.) Carlos M. Travieso-Gonzalez",
    role: "General Chair",
    bio: "University of Las Palmas de Gran Canaria, Spain",
    image: ktlogoPath
  },
  {
    id: 5,
    name: "Prof. (Dr.) Dinesh Goyal",
    role: "Conference Chair",
    bio: "Principal & Director, PIET, Jaipur",
    image: ktlogoPath
  },
  {
    id: 6,
    name: "Prof. (Dr.) Payal Bansal",
    role: "Organizing Chair",
    bio: "HOD, IoT Department, PIET, Jaipur",
    image: ktlogoPath
  }
];

export const TeamSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * index,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }),
    hover: {
      y: -5,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white w-full">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        <div className="section-heading w-full text-center">
          
          <h2 className="section-title mt-5">Committee</h2>
          <p className="section-des mt-5">
            Meet the distinguished leaders and organizers who are driving ICISRI-2026 forward.
          </p>
        </div>
        
        {/* Team grid with fixed height for exactly 2 rows and scrolling */}
        <div className="mt-16 px-4 w-full mx-auto relative">
          <div 
            ref={containerRef}
            className="h-auto overflow-visible pr-4 pb-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  className="rounded-2xl border border-[#F1F1F1] shadow-md bg-white overflow-hidden flex flex-col h-auto min-h-[180px] p-8 transition-all duration-300"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={index}
                >
                  <div className="flex flex-col justify-center flex-grow space-y-2">
                    <h3 className="font-bold text-xl md:text-2xl tracking-tight text-[#010D3E] leading-tight">{member.name}</h3>
                    <p className="text-lg text-[#001E80] font-bold">{member.role}</p>
                    <p className="text-base md:text-lg text-[#010D3E]/80 leading-relaxed font-medium">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Button */}
        <div className="flex justify-center mt-12">
          <a href="/committees">
            <button className="bg-[#001E80] text-white px-6 py-3 rounded-xl font-bold text-lg inline-flex items-center justify-center tracking-tight hover:bg-[#001E80]/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              View Full Committee
              <Image src={arrowRightPath} alt="Arrow right" width={20} height={20} className="h-5 w-5 ml-2 filter invert" />
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};