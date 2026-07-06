"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

// CommitteesHero Component
const CommitteesHero = () => {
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
        background: "linear-gradient(135deg, #4849F8 0%, #7688fa 50%, #ABC4FF 100%)",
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
              maxWidth: "64rem",
              width: "100%",
            }}
          >
            Conference Committees
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="italic text-base sm:text-lg"
            style={{ color: "rgba(255,255,255,0.5)", maxWidth: "34rem", lineHeight: 1.7 }}
          >
            &ldquo;Meet the distinguished experts leading ICCMIS-2026&rdquo;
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

// CommitteesSection Component
const committeeData = {
  chiefPatrons: [
    {
      id: 1,
      name: "Mr. Hari Singh Shekhawat",
      role: "Director (Infrastructure)",
      organization: "Poornima Group, Jaipur"
    },
    {
      id: 2,
      name: "Mr. MKM Shah",
      role: "Director (Admin & Finance)",
      organization: "Poornima Group, Jaipur"
    }
  ],
  honoraryChair: [
    {
      id: 3,
      name: "Prof. Sheng-Lung Peng",
      role: "Department of Creative Technologies and Product Design",
      organization: "National Taipei University of Business, Taiwan"
    },
    {
      id: 4,
      name: "Dr. MN Hooda",
      role: "Director",
      organization: "Bharati Vidyapeeth, New Delhi"
    }
  ],
  generalChair: [
    {
      id: 5,
      name: "Prof.(Dr.) CARLOS M, TRAVIESO-GONZALEZ",
      role: "Full Professor - Department of Signals & Communication (IDeTIC)",
      organization: "University of Las Palmas de Gran Canaria, Las Palmas"
    },
    {
      id: 6,
      name: "Deepak Mathur",
      role: "Member | Vice President",
      organization: "IEEE MGA Board"
    }
  ],
  conferenceChair: [
    {
      id: 7,
      name: "Prof.(Dr.) Dinesh Goyal",
      role: "Principal & Director",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 8,
      name: "Prof. Rachna Garg",
      role: "Associate Dean (Innovation) and Professor Department of Electronics and Communication Engineering",
      organization: "Delhi Technological University, Delhi"
    }
  ],
  organizingChair: [
    {
      id: 9,
      name: "Prof.(Dr.) Payal Bansal",
      role: "HOD - Applied Sciences",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 10,
      name: "Dr. Shruti Jain",
      role: "Associate Dean (Innovation) and Professor",
      organization: "JP University"
    }
  ],
  financeChair: [
    {
      id: 11,
      name: "Dr. Ritam Dutta",
      role: "Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 12,
      name: "Dr Richa Gupta",
      role: "Assistant Professor, Department of CSE",
      organization: "Jamia Hamdard"
    }
  ],
  publicityCommittee: [
    {
      id: 13,
      name: "Dr Madhav Sharma",
      role: "Associate Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 14,
      name: "Prof.(Dr.) RAJEEV KUMAR",
      role: "Professor",
      organization: "MIT, Moradabad"
    }
  ],
  publicityChair: [
    {
      id: 15,
      name: "Dr. Ashish Laddha",
      role: "Associate Professor",
      organization: "PIET, Jaipur"
    },
    {
      id: 16,
      name: "Prof.(Dr.) RAJEEV KUMAR",
      role: "Professor",
      organization: "MIT, Moradabad"
    },
    {
      id: 17,
      name: "Prof.(Dr.) Igor Jurcic",
      role: "Professor",
      organization: "University of Mostar"
    }
  ],
  logisticsHospitality: [
    {
      id: 18,
      name: "Ms Anmika Soni",
      role: "Assistant Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 19,
      name: "Laxman Singh Chauhan",
      role: "Technical Officer",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    }
  ],
  accommodationTransportation: [
    {
      id: 20,
      name: "Ms. Samiksha Agarwal",
      role: "Assistant Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    }
  ],
  technicalProgram: [
    {
      id: 21,
      name: "Prof (Dr) Sugandha Singh",
      role: "Dean-Faculty of Engineering and Technology and Prof. CSE Department",
      organization: "Guru Gobind Singh University"
    },
    {
      id: 22,
      name: "Dr. Badri N Subudhi",
      role: "Associate Professor",
      organization: "IIT Jammu"
    },
    {
      id: 23,
      name: "Dr. Mahendra Kumar",
      role: "Associate Professor",
      organization: "NIT JALANDHAR"
    },
    {
      id: 24,
      name: "Dr. Brojo Kishor Mishra",
      role: "Prof. & HOD, CSE",
      organization: "NIST UNIVERSITY"
    },
    {
      id: 25,
      name: "Dr. Ashish Chaudhary",
      role: "Assistant Professor",
      organization: "NIT Raipur"
    },
    {
      id: 26,
      name: "Dr. O.P Verma",
      role: "Prof & HOD, CSE",
      organization: "DTU, DELHI"
    },
    {
      id: 27,
      name: "Dr. Rajeeb Dey",
      role: "Associate Professor",
      organization: "NIT Silchar"
    },
    {
      id: 28,
      name: "Dr. Nitai Paitya",
      role: "Professor, AI-ML",
      organization: "Amity University, Kolkata"
    },
    {
      id: 29,
      name: "Dr. Suganthi K.",
      role: "Associate Professor",
      organization: "SRM Institute of Science & Technology, Chennai"
    }
  ],
  editorialBoard: [
    {
      id: 30,
      name: "Prof.(Dr.) Dinesh Goyal",
      role: "Principal & Director",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 31,
      name: "Prof.(Dr.) Payal Bansal",
      role: "HOD - Applied Sciences",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 32,
      name: "Dr. Madhav Sharma",
      role: "Associate Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 33,
      name: "Dr. Ashish Laddha",
      role: "Associate Professor",
      organization: "PIET, Jaipur"
    },
    {
      id: 34,
      name: "Dr. Ritam Dutta",
      role: "Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    }
  ],
  internationalSteering: [
    {
      id: 35,
      name: "DR. YOGESH KUMAR SINGLA",
      role: "Research Associate",
      organization: "University of Idaho, USA"
    },
    {
      id: 36,
      name: "DR. DIMITRIS KANELLOPOULOS",
      role: "Associate Professor",
      organization: "UNIVERSITY OF PATRAS, GREECE"
    },
    {
      id: 37,
      name: "Milan Tuba",
      role: "Professor and of Computer Science, Mathematics and Electrical Engineering.",
      organization: "Singidunum University Belgrade, Serbia"
    },
    {
      id: 38,
      name: "MOHD HELMY ABD WAHAB",
      role: "Senior Lecturer",
      organization: "UNIVERSITI TUN HUSSEIN ONN, MALAYSIA"
    },
    {
      id: 39,
      name: "J. MIKE WALKER",
      role: "Senior Lecturer",
      organization: "Department of Mechanical Engineering, Texas A&M University, USA"
    },
    {
      id: 40,
      name: "DR. SIVASAKTHIVEL THANGAVEL",
      role: "Senior Lecturer",
      organization: "GCETM, OMAN"
    }
  ],
  nationalSteering: [
    {
      id: 41,
      name: "Dr. Karan Nathwani",
      role: "Asst. Professor",
      organization: "IIT Jammu, India"
    },
    {
      id: 42,
      name: "Dr. Rashmi Agarwal",
      role: "Department of Electrical Engineering",
      organization: "J.C. Bose University of Science & Technology, YMCA, Faridabad, India"
    },
    {
      id: 43,
      name: "Dr. Felix Orlando",
      role: "Associate Professor",
      organization: "IIT Rorkee, India"
    },
    {
      id: 44,
      name: "Prof. Mridula Gupta",
      role: "Professor",
      organization: "University of Delhi, South Campus"
    },
    {
      id: 45,
      name: "Dr. Yamuna Prasad",
      role: "Assistant Professor",
      organization: "IIT Jammu, India"
    },
    {
      id: 46,
      name: "Dr. Reva Mishra",
      role: "Professor",
      organization: "Mody University, Center for online and distance education"
    }
  ],
  organizingCommittee: [
    {
      id: 47,
      name: "Ms Anmika Soni",
      role: "Assistant Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 48,
      name: "Ms. Samiksha Agarwal",
      role: "Assistant Professor",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 49,
      name: "Laxman Singh Chauhan",
      role: "Technical Officer",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 50,
      name: "Vinod Kumar Gurjar",
      role: "Technical Assistant",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 51,
      name: "Surendra Kumar Sharma",
      role: "Technical Assistant",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    }
  ],
  localAdvisory: [
    {
      id: 52,
      name: "Dr. Anil Kumar",
      role: "Prof. and Head, Department of CSE",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 53,
      name: "Dr. Budesh Kunwar",
      role: "Prof. and Head, Department of AI & DS",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    },
    {
      id: 54,
      name: "Dr. Sama Jain",
      role: "Prof. and Head, Department of Applied Sciences",
      organization: "Poornima Institute of Engineering & Technology, Jaipur"
    }
  ],
  publicationPartners: [
    {
      id: 55,
      name: "AIP Conference Proceedings",
      role: "Publishing Organisation",
      organization: "American Institute of Physics",
      logo: "/assets/pics/aip.jpg",
      website: "https://aip.scitation.org/journal/apc"
    }
  ]
};

const CommitteesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.02 * index,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }),
    hover: {
      y: -5,
      boxShadow: "0 20px 40px -10px rgba(72,73,248, 0.08)",
      borderColor: "rgba(72,73,248, 0.1)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const CommitteeCard = ({ member, index }: { member: any, index: number }) => {
    const cardContent = (
      <div className="flex flex-col justify-center h-full space-y-3">
        {member.logo && (
          <div className="mb-2 flex justify-center h-30 relative px-2">
            <Image
              src={member.logo}
              alt={`${member.name} logo`}
              width={200}
              height={80}
              className="object-contain h-full w-auto"
            />
          </div>
        )}
        <h3 className="font-bold text-lg md:text-xl tracking-tight text-[#090B26] leading-tight text-center">{member.name}</h3>
        <p className="text-sm md:text-base text-[#4849F8] font-semibold text-center">{member.role}</p>
        <p className="text-sm md:text-base text-[#090B26]/80 leading-relaxed font-medium text-center">{member.organization}</p>
      </div>
    );

    return (
      <motion.div
        key={member.id}
        className={twMerge(
          "bg-white overflow-hidden p-6 min-h-[200px] flex flex-col justify-center transition-all duration-300 relative group hover:bg-slate-50/60",
          member.website ? "cursor-pointer" : ""
        )}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        custom={index}
        onClick={() => member.website && member.website !== "#" && window.open(member.website, "_blank")}
      >
        {cardContent}
      </motion.div>
    );
  };

  const CommitteeSection = ({ title, members, startIndex }: { title: string, members: any[], startIndex: number }) => {
    const gridColsClass = 
      members.length === 1 
        ? "grid-cols-1 max-w-md" 
        : members.length === 2 
        ? "grid-cols-1 sm:grid-cols-2 max-w-2xl" 
        : members.length === 3 
        ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-4xl" 
        : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-full";

    return (
      <div className="mb-20 relative z-10 w-full">
        <h3 className="text-2xl md:text-3xl font-bold text-center tracking-tight mb-10 pb-4 border-b border-[#4849F8]/10 w-full px-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A0D3A] to-[#4849F8]">
            {title}
          </span>
        </h3>
        <div className={`grid ${gridColsClass} gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden mx-auto shadow-xl shadow-brand-neon/5`}>
          {members.map((member, index) => (
            <CommitteeCard key={member.id} member={member} index={startIndex + index} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      className="py-12 sm:py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #FDFDF6 50%, #FDFDF6 100%)",
      }}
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
        <div className="mt-4 px-4 max-w-7xl mx-auto">
          <CommitteeSection title="CHIEF PATRONS" members={committeeData.chiefPatrons} startIndex={0} />
          <CommitteeSection title="HONORARY CHAIR" members={committeeData.honoraryChair} startIndex={2} />
          <CommitteeSection title="GENERAL CHAIR" members={committeeData.generalChair} startIndex={4} />
          <CommitteeSection title="CONFERENCE CHAIR" members={committeeData.conferenceChair} startIndex={6} />
          <CommitteeSection title="ORGANIZING CHAIR" members={committeeData.organizingChair} startIndex={8} />
          <CommitteeSection title="FINANCE CHAIR" members={committeeData.financeChair} startIndex={10} />
          <CommitteeSection title="PUBLICITY COMMITTEE" members={committeeData.publicityCommittee} startIndex={12} />
          <CommitteeSection title="PUBLICITY CHAIR" members={committeeData.publicityChair} startIndex={14} />
          <CommitteeSection title="LOGISTICS & HOSPITALITY COMMITTEE" members={committeeData.logisticsHospitality} startIndex={17} />
          <CommitteeSection title="ACCOMMODATION & TRANSPORTATION COMMITTEE" members={committeeData.accommodationTransportation} startIndex={19} />
          <CommitteeSection title="TECHNICAL PROGRAM COMMITTEE" members={committeeData.technicalProgram} startIndex={20} />
          <CommitteeSection title="EDITORIAL BOARD" members={committeeData.editorialBoard} startIndex={29} />
          <CommitteeSection title="INTERNATIONAL STEERING COMMITTEE" members={committeeData.internationalSteering} startIndex={34} />
          <CommitteeSection title="NATIONAL STEERING COMMITTEE" members={committeeData.nationalSteering} startIndex={40} />
          <CommitteeSection title="ORGANIZING COMMITTEE" members={committeeData.organizingCommittee} startIndex={46} />
          <CommitteeSection title="LOCAL ADVISORY COMMITTEE" members={committeeData.localAdvisory} startIndex={51} />
        </div>
      </div>
    </section>
  );
};

export default function CommitteesPage() {
  return (
    <div>
      <CommitteesHero />
      <CommitteesSection />
    </div>
  );
}
