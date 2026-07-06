// "use client";

// import { motion } from "framer-motion";

// const fadeInUpVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
// };

// export const MicrosoftCMTNotice = () => {
//   return (
//     <section className="py-16 bg-gradient-to-b from-[#FDFDF6] to-white">
//       <div className="container">
//         <motion.div
//           className="max-w-5xl mx-auto px-4"
//           variants={fadeInUpVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <div className="bg-white rounded-2xl p-8 shadow-[0_7px_14px_#EAEAEA] border border-[#F1F1F1]">
//             <div className="flex items-start gap-4">
//               <div className="flex-shrink-0 mt-1">
//                 <svg 
//                   className="w-6 h-6 text-[#4849F8]" 
//                   fill="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
//                 </svg>
//               </div>
//               <div className="flex-1">
//                 <h3 className="font-bold text-xl text-[#090B26] mb-3">
//                   Acknowledgment
//                 </h3>
//                 <p className="text-[#090B26]/80 leading-relaxed text-base">
//                   The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };
