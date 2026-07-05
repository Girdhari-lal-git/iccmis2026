import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conference Reports & Publications",
  description: "Access conference reports, research publications, and proceedings from ICCMIS-2026. Submit your reports and explore published research in computational mathematics, optimization, and intelligent systems.",
  keywords: [
    "Conference Reports",
    "Research Publications",
    "Conference Proceedings",
    "ICCMIS Reports",
    "Academic Publications",
    "Research Papers",
    "Conference Documentation"
  ],
};

export default function ReportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
