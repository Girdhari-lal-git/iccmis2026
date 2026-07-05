import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conference Partners",
  description: "Discover our esteemed partners supporting ICISRI 2026. Meet our technical partners, publication partners, and organizing partners who make this international conference possible.",
  keywords: [
    "Conference Partners",
    "Technical Partners",
    "Publication Partners",
    "Organizing Partners",
    "ICISRI Partners",
    "IEEE Partners",
    "Industry Partners",
    "Academic Partners"
  ],
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
