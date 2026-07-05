import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conference Committees",
  description: "Meet the organizing committee, advisory board, and review committee members of ICCMIS-2026. Distinguished academics and industry experts leading the conference organization.",
  keywords: [
    "Conference Committee",
    "Organizing Committee",
    "Advisory Board",
    "Review Committee",
    "ICCMIS Committee",
    "Conference Organizers",
    "Academic Committee"
  ],
};

export default function CommitteesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
