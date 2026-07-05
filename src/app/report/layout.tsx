import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conference Reports & Publications",
  description: "Access conference reports, research publications, and proceedings from ICISRI 2026. Submit your reports and explore published research in intelligent systems, semiconductors, robotics, and IoT.",
  keywords: [
    "Conference Reports",
    "Research Publications",
    "Conference Proceedings",
    "ICISRI Reports",
    "Academic Publications",
    "Research Papers",
    "Conference Documentation"
  ],
};

export default function ReportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
