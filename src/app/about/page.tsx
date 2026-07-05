import { Metadata } from "next";
import { AboutHero } from "@/sections/about/AboutHero";
import { AboutIntro } from "@/sections/about/AboutIntro";
import { AboutPIET } from "@/sections/about/AboutPIET";
import { AboutAppliedSciencesDepartment } from "@/sections/about/AboutIoTDepartment";
import { HostCitySection } from "@/sections/about/HostCitySection";

export const metadata: Metadata = {
  title: "About & Venue",
  description: "Learn about the 1st International Conference on Computational Mathematics and Intelligent Systems (ICCMIS-2026), Poornima Institute of Engineering and Technology (PIET), Department of Applied Sciences, and our host city Jaipur.",
  keywords: [
    "About ICCMIS-2026",
    "PIET Jaipur",
    "Applied Sciences Department",
    "Autonomous Engineering College",
    "Jaipur Tourism",
    "Host City Jaipur",
    "Computational Mathematics Conference",
    "Intelligent Systems"
  ],
};

export default function AboutPage() {
  return (
    <div>
      <AboutHero />
      <AboutIntro />
      <AboutPIET />
      <AboutAppliedSciencesDepartment />
      <HostCitySection />
    </div>
  );
}
