import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registration",
  description: "Register for ICCMIS-2026 conference. View registration fees, payment details, and submission guidelines. All registered and presented papers will be published in conference proceedings.",
  keywords: [
    "ICCMIS Registration",
    "Conference Registration",
    "Registration Fees",
    "Paper Registration",
    "Conference Payment",
    "ICCMIS-2026 Registration",
    "Academic Conference Registration",
    "Research Paper Registration"
  ],
};

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
