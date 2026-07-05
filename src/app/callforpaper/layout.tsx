import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Call for Papers",
  description: "Submit your research papers to ICISRI 2026. We invite original research contributions in intelligent systems, semiconductors, robotics, IoT, AI, and related fields. View submission guidelines and important dates.",
  keywords: [
    "Call for Papers",
    "Paper Submission",
    "Research Papers",
    "ICISRI Submission",
    "Academic Papers",
    "Conference Submission",
    "Research Publication",
    "IEEE Papers"
  ],
};

export default function CallForPaperLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
