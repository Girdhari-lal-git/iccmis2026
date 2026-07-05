import { Metadata } from "next";
import { SpecialSessionHero } from "@/sections/special-session/SpecialSessionHero";
import { SpecialSessionContent } from "@/sections/special-session/SpecialSessionContent";

export const metadata: Metadata = {
  title: "Call for Special Sessions",
  description: "Propose and organize special sessions for ICISRI 2026. Join us in Jaipur for focused discussions on innovative technologies and research.",
  keywords: [
    "Special Session",
    "Call for Sessions",
    "ICISRI 2026",
    "Conference Proposal",
    "Session Organizer",
    "Jaipur Conference",
    "Academic Session"
  ],
};

export default function CallForSpecialSessionPage() {
  return (
    <div>
      <SpecialSessionHero />
      <SpecialSessionContent />
    </div>
  );
}
