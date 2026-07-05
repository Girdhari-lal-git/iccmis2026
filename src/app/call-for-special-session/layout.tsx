import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Call for Special Sessions",
  description: "Propose and organize special sessions for ICCMIS-2026. Join us in Jaipur for focused discussions on innovative technologies and research.",
  keywords: [
    "Special Session",
    "Call for Sessions",
    "ICCMIS-2026",
    "Conference Proposal",
    "Session Organizer",
    "Jaipur Conference",
    "Academic Session"
  ],
};

export default function CallForSpecialSessionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
