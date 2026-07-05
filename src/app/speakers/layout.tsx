import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keynote Speakers",
  description: "Meet the distinguished keynote speakers at ICCMIS-2026. Leading experts in computational mathematics, scientific computing, optimization, and intelligent systems will share their insights and research.",
  keywords: [
    "Keynote Speakers",
    "ICCMIS Speakers",
    "Conference Speakers",
    "Computational Mathematics",
    "Scientific Computing",
    "Optimization",
    "Intelligent Systems",
    "AI Researchers"
  ],
};

export default function SpeakersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
