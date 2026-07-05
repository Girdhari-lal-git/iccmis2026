"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

// Using direct public paths
const arrowRightPath = "/assets/arrow-right.svg";

// Committee data organized by sections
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

export const CommitteesSection = () => {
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
      boxShadow: "0 20px 40px -10px rgba(0, 30, 128, 0.08)",
      borderColor: "rgba(0, 30, 128, 0.1)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };
  // logo of partner 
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
        <h3 className="font-bold text-lg md:text-xl tracking-tight text-[#010D3E] leading-tight text-center">{member.name}</h3>
        <p className="text-sm md:text-base text-[#001E80] font-semibold text-center">{member.role}</p>
        <p className="text-sm md:text-base text-[#010D3E]/80 leading-relaxed font-medium text-center">{member.organization}</p>
      </div>
    );

    return (
      <motion.div
        key={member.id}
        className={twMerge(
          "rounded-2xl border border-[#001E80]/5 shadow-sm bg-white overflow-hidden p-6 h-full min-h-[200px] flex flex-col justify-center transition-all duration-300 relative group",
          member.website ? "cursor-pointer hover:border-[#001E80]/30" : ""
        )}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        whileHover="hover"
        viewport={{ once: true, amount: 0.2 }}
        custom={index}
        onClick={() => member.website && member.website !== "#" && window.open(member.website, "_blank")}
      >
        {cardContent}
      </motion.div>
    );
  };

  const CommitteeSection = ({ title, members, startIndex }: { title: string, members: any[], startIndex: number }) => (
    <div className="mb-20 relative z-10 w-full">
      <h3 className="text-2xl md:text-3xl font-bold text-center tracking-tight mb-10 pb-4 border-b border-[#001E80]/10 w-full px-4">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#001045] to-[#001E80]">
          {title}
        </span>
      </h3>
      <div className="flex flex-wrap justify-center gap-6 max-w-full mx-auto">
        {members.map((member, index) => (
          <div key={member.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]">
            <CommitteeCard member={member} index={startIndex + index} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className="py-12 sm:py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f4f7ff 50%, #eaefff 100%)",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#001E80 1px, transparent 1px), linear-gradient(90deg, #001E80 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="container px-4 relative z-10">
        {/* <div className="max-w-4xl mx-auto text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#001E80] to-[#001045]">
              Members of Conference
            </span>
          </h2>
          <p className="text-lg text-[#010D3E]/70 leading-relaxed max-w-2xl mx-auto">
            Meet the distinguished experts and organizers who are making ICCMIS 2026 possible.
          </p>
        </div> */}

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
          {/* <CommitteeSection title="PUBLICATION PARTNERS" members={committeeData.publicationPartners} startIndex={54} /> */}
        </div>
      </div>
    </section>
  );
};
