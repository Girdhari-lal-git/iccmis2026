import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Call for Papers",
  description: "Submit your research papers to ICCMIS-2026. We invite original research contributions in computational mathematics, scientific computing, optimization, intelligent systems, AI, and related fields. View submission guidelines and important dates.",
  keywords: [
    "Call for Papers",
    "Paper Submission",
    "Research Papers",
    "ICCMIS Submission",
    "Academic Papers",
    "Conference Submission",
    "Research Publication",
    "IEEE Papers"
  ],
};

export default function CallForPaperLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
