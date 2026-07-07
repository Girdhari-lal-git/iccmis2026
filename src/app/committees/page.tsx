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
  honoraryPatrons: [
    {
      id: 1,
      name: "Mr. Hari Singh Shekhawat",
      role: "Director (Infrastructure)",
      organization: "Poornima Group, Jaipur India"
    },
    {
      id: 2,
      name: "Mr. MKM Shah",
      role: "Director (Admin & Finance)",
      organization: "Poornima Group, Jaipur"
    }
  ],
  patron: [
    {
      id: 3,
      name: "Prof (Dr.) Dinesh Goyal",
      role: "Director & Principal",
      organization: "PIET"
    }
  ],
  conferenceChair: [
    {
      id: 4,
      name: "Prof. (Dr.) Rekha Nair",
      role: "Professor, Department of Applied Mathematics",
      organization: "Poornima Institute of Engineering & Technology, India"
    }
  ],
  conveners: [
    {
      id: 5,
      name: "Dr Mahak Bhatia",
      role: "Associate Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 6,
      name: "Dr Ashwini Kumar",
      role: "Associate Professor, Department of Computer Science",
      organization: "Poornima Institute of Engineering & Technology"
    }
  ],
  organizingSecretaries: [
    {
      id: 7,
      name: "Dr. Deepen Banoriya",
      role: "Professor, Department of Applied Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 8,
      name: "Dr. Rituraj Singh Rathore",
      role: "Associate Professor, Department of Applied Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    }
  ],
  organizingChairs: [
    {
      id: 9,
      name: "Prof. (Dr) Anil Kumar"
    },
    {
      id: 10,
      name: "Prof. (Dr.) Budesh Kanwar"
    },
    {
      id: 11,
      name: "Prof. (Dr.) Payal Bansal"
    }
  ],
  organizingCoChairs: [
    {
      id: 12,
      name: "Dr. Shikha Gautam"
    },
    {
      id: 13,
      name: "Dr. Uday Pratap"
    },
    {
      id: 14,
      name: "Mr. Amit Kumar"
    },
    {
      id: 15,
      name: "Mr Abhishek Dandich"
    },
    {
      id: 16,
      name: "Ms. Alka Rani"
    },
    {
      id: 17,
      name: "Mr Vikas Kumar"
    }
  ],
  technicalProgramCommittee: [
    {
      id: 18,
      name: "Prof. O.P. Sikhwal",
      role: "Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 19,
      name: "Prof. Priya Mathur",
      role: "Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 20,
      name: "Dr. Madhav",
      role: "Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 21,
      name: "Dr Aisha Rafi",
      role: "Associate Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 22,
      name: "Dr Pooja Rani",
      role: "Assistant Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 23,
      name: "Mr Ashok Kumar",
      role: "Assistant Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 24,
      name: "Ms. Rimjhim Jain",
      role: "Assistant Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 25,
      name: "Dr Shruti Gupta",
      role: "Associate Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 26,
      name: "Dr Shruti Thapar",
      role: "Associate Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 27,
      name: "Dr. Rittam Dutta",
      role: "Associate Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 28,
      name: "Dr. Khushboo",
      role: "Assistant Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    }
  ],
  publicationCommittee: [
    {
      id: 29,
      name: "Prof. O.P. Sikhwal",
      role: "Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 30,
      name: "Dr. Shikha Gautam",
      role: "Professor, Department of Computer Sciences",
      organization: "Poornima Institute of Engineering & Technology"
    },
    {
      id: 90,
      name: "Dr Pooja rani",
      role: "Assistant Professor, Department of Mathematics",
      organization: "Poornima Institute of Engineering & Technology"
    }
  ],
  socialMediaCommittee: [
    { id: 31, name: "Prof. Krati Bhoomia" },
    { id: 32, name: "Ms. Charul Bapna" },
    { id: 33, name: "Ms Dhwani Gangwal" },
    { id: 34, name: "Mr Himanshu Giria" },
    { id: 35, name: "Mr Shiv Prakash" },
    { id: 36, name: "Mr Vishnu Prakash" }
  ],
  financeCommittee: [
    { id: 37, name: "Dr Nitin Mathur" },
    { id: 38, name: "Mr Vishal Rohella" },
    { id: 39, name: "Dr. Neetu Sharma" }
  ],
  internationalAdvisory: [
    {
      id: 40,
      name: "Makinde, O. D.",
      organization: "Stellenbosch University, Stellenbosch, South Africa"
    },
    {
      id: 41,
      name: "Opeyemi Oyedeji, Mojeed",
      organization: "King Fahd University of Petroleum and Minerals, Dhahran, Saudi Arabia"
    },
    {
      id: 42,
      name: "Prof. (Dr.) Brij B. Gupta",
      organization: "Asia University, Taiwan"
    },
    {
      id: 43,
      name: "Prof. (Dr.) K. S. Nisar",
      organization: "Prince Sattam Bin Abdulaziz University, Saudi Arabia"
    },
    {
      id: 44,
      name: "Prof. (Dr.) Dumitru Baleanu",
      organization: "Cankaya University, Ankara, Turkey"
    },
    {
      id: 45,
      name: "Prof. (Dr.) Amer Ibrahim Al-Omari",
      organization: "Al al-Bayt University, Jordan"
    },
    {
      id: 46,
      name: "Prof. (Dr.) A.M. Elsawah",
      organization: "Beijing Normal University-Hong Kong Baptist University United International College, Zhuhai, China"
    },
    {
      id: 47,
      name: "Prof. (Dr.) Ong Seng Huat",
      organization: "UCSI University, Malaysia"
    },
    {
      id: 48,
      name: "Prof. (Dr.) Sathiyaraj Thambiayya",
      organization: "UCSI University, Kuala Lumpur, Malaysia"
    },
    {
      id: 49,
      name: "Prof. (Dr.) Ismail Naci Cangul",
      organization: "Uludag University, Turkey"
    },
    {
      id: 50,
      name: "Prof. (Dr.) Vichian Laohakosol",
      organization: "Kasetsart University, Bangkok, Thailand"
    },
    {
      id: 51,
      name: "Dr. Carlos M. Travieso-Gonzalez",
      organization: "University of Las Palmas de Gran Canaria, Spain, Europe"
    },
    {
      id: 52,
      name: "Prof Roman Danel",
      organization: "Institute of Technology and Business, Czech Republic, Europe"
    },
    {
      id: 53,
      name: "Prof. Mike Hinchey",
      organization: "Chair UK and Ireland Section IEEE, UK, Ireland, Europe"
    },
    {
      id: 54,
      name: "Dr. Ankit Agrawal",
      organization: "Northwestern University, USA, North America"
    },
    {
      id: 55,
      name: "Prof. Valentina E. Balas",
      organization: "University of Arad, Romania, Europe"
    },
    {
      id: 56,
      name: "Dr. Sheng-Lung Peng",
      organization: "National Tsing Hua University, Taiwan, Asia"
    },
    {
      id: 57,
      name: "Dr. Abhishek Mukherji",
      role: "Field CTO & AVP / Head of AI Research",
      organization: "Centerific, USA, North America"
    }
  ],
  nationalAdvisory: [
    {
      id: 58,
      name: "Prof (Dr.) Somitra Sanadhya",
      organization: "Wadhwani School of AI and Intelligent Systems, IIT Kanpur, India, Asia"
    },
    {
      id: 59,
      name: "Prof. (Dr.) Dhanesh Patel",
      organization: "Maharaja Sayajirao University of Baroda, Gujarat, India"
    },
    {
      id: 60,
      name: "Prof. (Dr.) S. Ponnusamy",
      organization: "IIT, Chennai, India"
    },
    {
      id: 61,
      name: "Prof. (Dr.) Gajendra Kumar Vishwakarma",
      organization: "IIT, Dhanbad, India"
    },
    {
      id: 62,
      name: "Prof. (Dr.) Swadesh Kumar Sahoo",
      organization: "IIT, Indore, India"
    },
    {
      id: 63,
      name: "Dr. J. C. Bansal",
      organization: "South Asian University, New Delhi, India"
    },
    {
      id: 64,
      name: "Prof. (Dr.) Kuldeep Singh Charak",
      organization: "University of Jammu, Jammu"
    },
    {
      id: 65,
      name: "Prof. D.S. Hooda",
      organization: "Former PVC, Kurukshetra, GJ University of Science, Hisar"
    },
    {
      id: 66,
      name: "Dr. K. K. Gupta",
      organization: "Shri Ram Murti Smarak College of Engineering & Technology, Bareilly"
    },
    {
      id: 67,
      name: "Prof. (Dr.) C.B. Gupta",
      organization: "Former Professor, BITS, Pilani and The North Cap University, Gurugram, India"
    },
    {
      id: 68,
      name: "Prof. (Dr.) Anil Goyal",
      organization: "Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (M. P.) India"
    },
    {
      id: 69,
      name: "Prof. (Dr.) D. K. Jain",
      organization: "Madhav Institute of Technology & Science (MITS), Gwalior (M. P.) India"
    },
    {
      id: 70,
      name: "Dr. Sandeep Tiwari",
      organization: "Vikram University, Ujjain (M.P.)"
    },
    {
      id: 71,
      name: "Prof. (Dr.) Binwal",
      organization: "Mody University of Science and Technology, Lakshamangarh, Sikar (Raj.) India"
    },
    {
      id: 72,
      name: "Dr. Ritu Agarwal",
      organization: "MNIT, Jaipur, (Raj.) India"
    },
    {
      id: 73,
      name: "Dr. S. D. Purohit",
      organization: "RTU Kota (Raj.) India"
    },
    {
      id: 74,
      name: "Prof. (Dr.) V. K. Gupta",
      organization: "Govt. Madhav Science College, Ujjain (M. P.) India"
    },
    {
      id: 75,
      name: "Prof. (Dr.) R. K. Sharma",
      organization: "Govt. P. G. College, Shujalpur (M. P.) India"
    },
    {
      id: 76,
      name: "Dr. Mamta Singh",
      organization: "Bundelkhand University, Jhansi, India"
    },
    {
      id: 77,
      name: "Dr. Ravi Gor",
      organization: "Gujarat University, Ahmedabad"
    },
    {
      id: 78,
      name: "Prof. (Dr.) K. Srinivasa Rao",
      organization: "SCSVMV University, Kanchipuram, Tamilnadu"
    },
    {
      id: 79,
      name: "Dr. Kailash M. Patil",
      organization: "Dharmsinh Desai University, Nadiad, Gujarat"
    },
    {
      id: 80,
      name: "Dr. Ramakant Bhardwaj",
      organization: "AMITY University, Kolkata (W.B.)"
    },
    {
      id: 81,
      name: "Dr. Vipin Kumar",
      organization: "BKBIET, Pilani"
    },
    {
      id: 82,
      name: "Prof. (Dr.) A. K. Malik",
      organization: "Rajarshi Tandon Open University, Prayagraj, (U. P.) India"
    },
    {
      id: 83,
      name: "Dr. R. K. Gujetiya",
      organization: "Swami Vivekanand Govt. P. G. College, Neemuch (M. P.)"
    },
    {
      id: 84,
      name: "Dr. V. C. Jain",
      organization: "Govt. Engineering College, Ajmer (Raj.)"
    },
    {
      id: 85,
      name: "Dr. R. P. Sharma",
      organization: "Govt. Engineering College, Ajmer (Raj.)"
    },
  ],
  ethicsPublicationIntegrityCommittee: [
    { id: 87, name: "Mr Sharad Shrivastava" },
    { id: 88, name: "Ms Dhwani Gangwal" },
    { id: 89, name: "Ms Rimjhim Jain" }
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

  const CommitteeCard = ({ member, index, cardWidthClass }: { member: any, index: number, cardWidthClass: string }) => {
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
        {member.role && (
          <p className="text-sm md:text-base text-[#4849F8] font-semibold text-center">{member.role}</p>
        )}
        {member.organization && (
          <p className="text-sm md:text-base text-[#090B26]/80 leading-relaxed font-medium text-center">{member.organization}</p>
        )}
      </div>
    );

    return (
      <motion.div
        key={member.id}
        className={twMerge(
          "bg-white overflow-hidden p-6 min-h-[200px] flex flex-col justify-center transition-all duration-300 relative group hover:bg-slate-50/60",
          cardWidthClass,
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
    const cardWidthClass =
      members.length === 1
        ? "w-full"
        : members.length === 2
          ? "w-full sm:w-[calc(50%-1px)]"
          : members.length === 3
            ? "w-full sm:w-[calc(50%-1px)] md:w-[calc(33.333%-1px)]"
            : "w-full sm:w-[calc(50%-1px)] md:w-[calc(33.333%-1px)] lg:w-[calc(25%-1px)]";

    const maxWithClass =
      members.length === 1
        ? "max-w-md"
        : members.length === 2
          ? "max-w-2xl"
          : members.length === 3
            ? "max-w-4xl"
            : "max-w-full";

    return (
      <div className="mb-20 relative z-10 w-full">
        <h3 className="text-2xl md:text-3xl font-bold text-center tracking-tight mb-10 pb-4 border-b border-[#4849F8]/10 w-full px-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0b0f19] to-[#4849F8]">
            {title}
          </span>
        </h3>
        <div className={`flex flex-wrap justify-center ${maxWithClass} gap-[1px] bg-brand-neon/15 border border-brand-neon/15 rounded-3xl overflow-hidden mx-auto shadow-xl shadow-brand-neon/5`}>
          {members.map((member, index) => (
            <CommitteeCard key={member.id} member={member} index={startIndex + index} cardWidthClass={cardWidthClass} />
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
          <CommitteeSection title="HONORARY PATRONS" members={committeeData.honoraryPatrons} startIndex={0} />
          <CommitteeSection title="PATRON" members={committeeData.patron} startIndex={2} />
          <CommitteeSection title="CONFERENCE CHAIR" members={committeeData.conferenceChair} startIndex={3} />
          <CommitteeSection title="CONVENERS" members={committeeData.conveners} startIndex={4} />
          <CommitteeSection title="CONFERENCE ORGANIZING SECRETARIES" members={committeeData.organizingSecretaries} startIndex={6} />
          <CommitteeSection title="ORGANIZING CHAIRS" members={committeeData.organizingChairs} startIndex={8} />
          <CommitteeSection title="ORGANIZING CO-CHAIRS" members={committeeData.organizingCoChairs} startIndex={11} />
          <CommitteeSection title="TECHNICAL PROGRAM COMMITTEE" members={committeeData.technicalProgramCommittee} startIndex={17} />
          <CommitteeSection title="PUBLICATION COMMITTEE" members={committeeData.publicationCommittee} startIndex={28} />
          <CommitteeSection title="SOCIAL MEDIA COMMITTEE" members={committeeData.socialMediaCommittee} startIndex={30} />
          <CommitteeSection title="FINANCE COMMITTEE" members={committeeData.financeCommittee} startIndex={36} />
          <CommitteeSection title="INTERNATIONAL ADVISORY COMMITTEE" members={committeeData.internationalAdvisory} startIndex={39} />
          <CommitteeSection title="NATIONAL ADVISORY COMMITTEE" members={committeeData.nationalAdvisory} startIndex={57} />
          <CommitteeSection title="ETHICS & PUBLICATION INTEGRITY COMMITTEE" members={committeeData.ethicsPublicationIntegrityCommittee} startIndex={86} />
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
