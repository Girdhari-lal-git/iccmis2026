"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaUniversity, FaCreditCard, FaGlobe, FaUsers } from "react-icons/fa";

// Assets
const cylinderImagePath = "/assets/cylinder.png";
const cogImagePath = "/assets/cog.png";
const arrowRightPath = "/assets/arrow-right.svg";

// RegistrationHero Component
const RegistrationHero = () => {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const floatingObjectVariants = {
    float: {
      y: [0, -15, 0],
      x: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        repeatType: "mirror" as const,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section
      ref={heroRef}
      className="min-h-[60vh] flex items-center overflow-x-clip relative"
      style={{ 
        background: "linear-gradient(180deg, white 0%, #F5F6F9 50%, #FDFDF6 100%)",
      }}
    >
      {/* Floating decorative elements */}
      <motion.div 
        className="absolute -left-10 top-1/3 opacity-50 hidden md:block" 
        variants={floatingObjectVariants}
        animate="float"
      >
        <Image 
          src={cylinderImagePath} 
          alt="Decorative cylinder" 
          width={120} 
          height={120}
        />
      </motion.div>

      <motion.div 
        className="absolute right-10 bottom-1/4 opacity-40 hidden md:block" 
        variants={floatingObjectVariants}
        animate="float"
        style={{ animationDelay: "-1.5s" }}
      >
        <Image 
          src={cogImagePath} 
          alt="Decorative cog" 
          width={150} 
          height={150}
        />
      </motion.div>

      <div className="container py-4 sm:py-3 md:py-6 mx-auto">
        <motion.div 
          className="flex flex-col items-center justify-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Conference Tag */}
          <motion.div 
            className="px-4 py-1.5 bg-[#4849F8] text-white text-sm rounded-full mb-4 md:mb-6"
            variants={itemVariants}
          >
            ICCMIS-2026
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 
            className="text-[#090B26] text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-5xl leading-tight px-4"
            variants={itemVariants}
          >
            Conference <span className="text-[#4849F8]">Registration</span>
          </motion.h1>
          
          <motion.div 
            className="mt-4 md:mt-6 max-w-4xl text-[#090B26]/80 text-lg sm:text-xl md:text-2xl font-medium px-4"
            variants={itemVariants}
          >
            Register for ICCMIS-2026 - 1st International Conference on Computational Mathematics and Intelligent Systems
          </motion.div>
          
          {/* Tagline */}
          <motion.div 
            className="mt-4 md:mt-6 max-w-3xl text-[#090B26]/70 text-base sm:text-lg md:text-xl italic px-4"
            variants={itemVariants}
          >
            &quot;Secure your place in the future of computational mathematics and intelligent systems&quot;
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// RegistrationContent Component
const RegistrationContent = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section className="py-3 sm:py-4 md:py-4 bg-white">
      <div className="container px-4 max-w-4xl mx-auto">
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Registration Guidelines */}
          <motion.div 
            className="mb-12"
            variants={itemVariants}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#090B26] mb-6">
              Registration & Submission Guidelines
            </h2>
            
            <div className="bg-gradient-to-br from-white to-[#F8FAFF] rounded-2xl p-6 sm:p-8 shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1]">
              <h3 className="text-xl font-semibold text-[#090B26] mb-4">Registration Process</h3>
              <div className="text-[#090B26]/80 leading-relaxed space-y-5 text-justify text-sm sm:text-base">
                <div>
                  <p className="font-semibold text-[#090B26] mb-1">1) Page Limit & Format</p>
                  <p className="text-xs sm:text-sm">Recommended paper length: 10–12 pages, including references. Strictly format using Springer LNCS/CCIS Word or LaTeX templates.</p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#090B26] mb-1">2) Peer Review & Acceptance</p>
                  <p className="text-xs sm:text-sm">Every paper goes through a double-blind peer-review. Plagiarism index must be below 15% (excluding references), and AI content must be 0%.</p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#090B26] mb-1">3) Submission Portal</p>
                  <a 
                    href="https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FICCMIS2026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-[#4849F8] font-bold hover:underline"
                  >
                    Go to Microsoft CMT Portal &rarr;
                  </a>
                </div>
                
                <div>
                  <p className="font-semibold text-[#090B26] mb-1">4) Final Registration Requirements (For Accepted Papers)</p>
                  <p className="text-xs sm:text-sm mb-2">Once your paper is accepted, please prepare a zip folder containing:</p>
                  <ul className="text-xs sm:text-sm space-y-1.5 ml-4 list-disc text-slate-600">
                    <li>a) Paper_ID_Camera_Ready (in docx format)</li>
                    <li>b) Paper_ID_Camera_Ready (in PDF format)</li>
                    <li>c) Paper_ID_Reviewer_Remarks (Response to reviewers)</li>
                    <li>d) Paper_ID_Payment_Proof (Receipt of bank transfer)</li>
                    <li>e) Paper_ID_Copyright (Signed Springer copyright form)</li>
                  </ul>
                  <p className="text-xs sm:text-sm mt-3 font-semibold text-slate-700">
                    Compress all these files into a single zip file named &quot;Paper_ID_ICCMIS_2026&quot; and email it to <a href="mailto:iccmis2026@poornima.org" className="text-[#4849F8] hover:underline">iccmis2026@poornima.org</a>.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Formatting Guidelines */}
          <motion.div 
            className="mb-12"
            variants={itemVariants}
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1]">
              <h3 className="text-xl font-semibold text-[#090B26] mb-4">Author Guidelines & Formatting</h3>
              <p className="text-[#090B26]/80 text-sm sm:text-base leading-relaxed mb-6 text-justify">
                Submit papers strictly formatted as per Springer Conference Proceedings template through the Microsoft CMT portal.
              </p>
              
              <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row">
                <a
                  href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#4849F8] text-white px-4 sm:px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center tracking-tight hover:bg-[#4849F8]/90 transition-colors text-xs sm:text-sm"
                >
                  Springer LNCS Guidelines
                  <Image src={arrowRightPath} alt="Arrow right" width={16} height={16} className="h-4 w-4 ml-2 filter invert" />
                </a>
                
                <a
                  href="https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FICCMIS2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-4 sm:px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center tracking-tight hover:bg-black/90 transition-colors text-xs sm:text-sm"
                >
                  CMT Submission Portal
                  <Image src={arrowRightPath} alt="Arrow right" width={16} height={16} className="h-4 w-4 ml-2 filter invert" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Important Dates */}
          <motion.div 
            className="mb-12"
            variants={itemVariants}
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1]">
              <h3 className="text-xl font-semibold text-[#090B26] mb-4">Registration Deadlines</h3>
              <div className="text-[#090B26]/80 leading-relaxed text-sm space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-[#F1F1F1]/50">
                  <span className="font-medium">Paper Submission Opens:</span>
                  <span className="text-[#4849F8] font-semibold">15 July, 2026</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#F1F1F1]/50">
                  <span className="font-medium">Paper Submission Deadline:</span>
                  <span className="text-[#4849F8] font-semibold">01 September, 2026</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#F1F1F1]/50">
                  <span className="font-medium">Acceptance Notification:</span>
                  <span className="text-[#4849F8] font-semibold">30 September, 2026</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#F1F1F1]/50">
                  <span className="font-medium">Camera Ready Submission:</span>
                  <span className="text-[#4849F8] font-semibold">10 October, 2026</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#F1F1F1]/50">
                  <span className="font-medium">Registration Deadline:</span>
                  <span className="text-[#4849F8] font-semibold">15 October, 2026</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Conference Dates:</span>
                  <span className="text-[#4849F8] font-semibold">30–31 October, 2026</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Copy Right Form */}
          <motion.div 
            className="mb-12"
            variants={itemVariants}
          >
            <div className="bg-gradient-to-br from-[#4849F8] to-[#183EC2] rounded-2xl p-6 sm:p-8 text-white">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Copyright Form</h3>
                  <p className="text-white/90 text-sm">Download the Springer Consent to Publish / Copyright Agreement form.</p>
                </div>
                <a
                  href="/coming-soon"
                  className="bg-white text-[#4849F8] px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center tracking-tight hover:bg-white/90 transition-colors text-sm"
                >
                  Download Form
                  <Image src={arrowRightPath} alt="Arrow right" width={16} height={16} className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Author Limit Note */}
          <motion.div 
            variants={itemVariants}
          >
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">Important Notice</h4>
                  <p className="text-amber-700 text-sm leading-relaxed">
                    <strong>No Paper to Have More Than 5 Authors</strong> - Please ensure your manuscript strictly complies with this requirement.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// RegistrationFees Component
const RegistrationFees = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const registrationData = [
    {
      category: "Faculty",
      earlyBird: "INR 8000",
      regular: "INR 9000"
    },
    {
      category: "Faculty with International Co-Author",
      earlyBird: "INR 7000",
      regular: "INR 8000"
    },
    {
      category: "International Author",
      earlyBird: "USD 120",
      regular: "USD 150"
    },
    {
      category: "Industry Professional",
      earlyBird: "INR 8500",
      regular: "INR 9,500"
    },
     {
      category: "Ph.D. Scholar",
      earlyBird: "INR 6500",
      regular: "INR 7500"
    },
    {
      category: "UG./PG. Scholar",
      earlyBird: "INR 4500",
      regular: "INR 5500"
    },
    {
      category: "Attendee",
      earlyBird: "INR 1500",
      regular: "INR 2000"
    }
  ];

  return (
    <section className="py-3 sm:py-4 md:py-4 lg:py-5 bg-gradient-to-b from-white to-[#FDFDF6]">
      <div className="container px-4 max-w-6xl mx-auto">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12"
            variants={itemVariants}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#090B26] mb-4">
              Registration Fees
            </h2>
            <p className="text-[#090B26]/80 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
              Below are the registration fees details for ICCMIS-2026. Authors can pay the corresponding fees in the official bank account listed in the next section.
            </p>
          </motion.div>

          {/* Registration Table */}
          <motion.div 
            className="bg-white rounded-2xl shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1] overflow-hidden"
            variants={itemVariants}
          >
            {/* Table Header */}
            <div className="bg-gradient-to-r from-[#4849F8] to-[#183EC2] text-white p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="font-semibold text-base sm:text-lg">CATEGORY</div>
                <div className="font-semibold text-base sm:text-lg text-center md:text-left">Early Bird (Till 15 Sept 2026)</div>
                <div className="font-semibold text-base sm:text-lg text-center md:text-left">Regular (After 15 Sept 2026)</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-[#F1F1F1]">
              {registrationData.map((row, index) => (
                <div 
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 sm:p-6 hover:bg-[#F8FAFF] transition-colors"
                >
                  <div className="font-semibold text-[#090B26]">
                    {row.category}
                  </div>
                  <div className="text-[#4849F8] font-semibold text-center md:text-left">
                    {row.earlyBird}
                  </div>
                  <div className="text-[#4849F8] font-semibold text-center md:text-left">
                    {row.regular}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Registration Note */}
          <motion.div 
            className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8"
            variants={itemVariants}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                <span className="text-white text-sm font-bold">i</span>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Registration Information</h4>
                <p className="text-blue-700 text-sm md:text-base leading-relaxed">
                  Early Bird Registration is available until <strong>15 September 2026</strong>. Regular registration fees apply after this date until <strong>15 October 2026</strong>. 
                  All registration fees are inclusive of conference materials, session attendance, lunches, and tea breaks during the conference.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// AccountDetails Component
const AccountDetails = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const accountDetails = [
    {
      label: "Account Name",
      value: "POORNIMA INSTITUTE PART THREE",
      icon: FaUniversity
    },
    {
      label: "Account Number",
      value: "50200067730771",
      icon: FaCreditCard
    },
    {
      label: "Bank",
      value: "HDFC BANK LTD. F-129 RIICO INDUSTRIAL AREA SITAPURA JAIPUR",
      icon: FaUniversity
    },
    {
      label: "IFSC Code",
      value: "HDFC0003873",
      icon: FaCreditCard
    },
   
  ];

  return (
    <section className="py-3 sm:py-4 md:py-4  bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12"
            variants={itemVariants}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#090B26] mb-4">
              Account Details
            </h2>
            <p className="text-[#090B26]/80 text-lg max-w-3xl mx-auto">
              Use the following bank account details to make your conference registration payment
            </p>
          </motion.div>

          {/* Account Details Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            variants={itemVariants}
          >
            {accountDetails.map((detail, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-white to-[#F8FAFF] rounded-2xl p-6 shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1] hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#4849F8]/10 rounded-xl flex items-center justify-center">
                    <detail.icon className="w-6 h-6 text-[#4849F8]" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-[#090B26] mb-2">{detail.label}</h4>
                    <p className="text-[#4849F8] font-mono text-sm sm:text-base break-all">
                      {detail.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Payment Instructions */}
          <motion.div 
            className="bg-gradient-to-br from-[#4849F8] to-[#183EC2] rounded-2xl p-6 sm:p-8 text-white mb-8"
            variants={itemVariants}
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-3">
              <FaCreditCard className="w-6 h-6" />
              Payment Instructions
            </h3>
            <div className="space-y-3 text-white/90">
              <p>• Transfer the registration fee to the above mentioned bank account</p>
              <p>• Keep the transaction receipt for verification purposes</p>
              <p>• Email the payment proof along with your registration details</p>
              <p>• Registration will be confirmed only after payment verification</p>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8"
            variants={itemVariants}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mt-1">
                <FaUsers className="w-3 h-3 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-800 mb-2">Need Help with Registration?</h4>
                <p className="text-emerald-700 mb-3">
                  For any queries regarding registration, payment, or technical issues, please contact our support team.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="mailto:iccmis.2026@poornima.org"
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors text-center"
                  >
                    Email Support
                  </a>
                  <a 
                    href="/contact"
                    className="bg-white text-emerald-600 border border-emerald-600 px-4 py-2 rounded-lg font-medium hover:bg-emerald-50 transition-colors text-center"
                  >
                    Contact Page
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default function RegistrationPage() {
  return (
    <div>
      <RegistrationHero />
      <RegistrationFees />
      <AccountDetails />
      <RegistrationContent />
     
      
    </div>
  );
}
