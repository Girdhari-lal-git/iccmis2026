import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with ICCMIS-2026 organizers. Find contact information, location details, FAQs, and connect with us for conference inquiries, paper submissions, and registration support.",
  keywords: [
    "Contact ICCMIS",
    "Conference Contact",
    "PIET Contact",
    "Conference Inquiry",
    "Registration Support",
    "Paper Submission Help",
    "Conference Location",
    "Jaipur Conference"
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
