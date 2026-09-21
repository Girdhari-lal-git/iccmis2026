"use client";
import Image from "next/image";
import Link from "next/link";

const logoPath = "/assets/pics/logo.webp";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Committees", href: "/committees" },
  { label: "Call for Paper", href: "/callforpaper" },
  { label: "Speakers", href: "/speakers" },
  // { label: "Sponsorship", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const websiteLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "Report", href: "/report" },
  // { label: "Developer", href: "https://github.com/relaxkartikey", external: true },
];

const socialLinks = [
  {
    label: "X (Twitter)",
    href: "https://x.com/PIET_Jaipur",
    icon: "/assets/social-x.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/piet_jaipur/?hl=en",
    icon: "/assets/social-insta.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/poornima-group-of-colleges",
    icon: "/assets/social-linkedin.svg",
  },
];

export const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden border-t border-[#ABC4FF]/30" style={{ background: "linear-gradient(180deg, #f5f8ff 0%, #e6efff 100%)" }}>
      {/* Top gradient separator matching navbar */}
      <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(72,73,248,0.2), rgba(171,196,255,0.5), transparent)" }} />

      {/* Subtle grid bg */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(171,196,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(171,196,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-25" style={{ background: "radial-gradient(circle, #ABC4FF, transparent 70%)" }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #7688fa, transparent 70%)" }} />

      <div className="relative z-10 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 pt-12 pb-6">

        {/* ── Main bento grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#ABC4FF]/30 border border-[#ABC4FF]/40 rounded-3xl overflow-hidden shadow-lg mb-6 max-w-7xl mx-auto">

          
          {/* Col 1 – Navigation */}
          <div className="bg-white/55 backdrop-blur-md p-5 sm:p-6 space-y-4 transition-all duration-300 hover:bg-white/70">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4849F8]">
              Navigation
            </h3>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-2 text-slate-600 text-sm hover:text-[#4849F8] transition-colors duration-200"
                >
                  <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#4849F8,#ABC4FF)" }} />
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 2 – Website */}
          <div className="bg-white/55 backdrop-blur-md p-5 sm:p-6 space-y-4 transition-all duration-300 hover:bg-white/70">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4849F8]">
              Website
            </h3>
            <nav className="flex flex-col gap-2.5">
              {websiteLinks.map((l) => (
                l.external ? (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-slate-600 text-sm hover:text-[#4849F8] transition-colors duration-200"
                  >
                    <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#4849F8,#ABC4FF)" }} />
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="group flex items-center gap-2 text-slate-600 text-sm hover:text-[#4849F8] transition-colors duration-200"
                  >
                    <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#4849F8,#ABC4FF)" }} />
                    {l.label}
                  </Link>
                )
              ))}
            </nav>
          </div>

          {/* Col 3 – Organizers */}
          <div className="bg-white/55 backdrop-blur-md p-5 sm:p-6 space-y-4 flex flex-col justify-between transition-all duration-300 hover:bg-white/70">
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4849F8]">
                Organizers
              </h3>
              <div className="flex flex-wrap gap-3">
                <div
                  className="rounded-2xl p-4 flex items-center justify-center transition-all duration-200 hover:scale-[1.03] hover:shadow-md border border-[#ABC4FF]/25 bg-white/95 w-32 h-32 shadow-sm"
                >
                  <Image
                    src="/assets/pics/piet.png"
                    alt="PIET Organizer"
                    width={100}
                    height={100}
                    className="object-contain w-full h-full"
                  />
                </div>
              </div>
            </div>

            
          </div>

          {/* Col 4 – Register Now */}
          <div className="bg-white/55 backdrop-blur-md p-5 sm:p-6 flex flex-col items-center justify-center text-center">

    <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4849F8] mb-3">
        Register Now
    </h3>

    <p className="text-sm text-slate-600 mb-5">
        Join ICCMIS-2026 and present your research to an international audience.
    </p>

    <Link
        href="/registration"
        className="register-glow inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold w-full transition-all duration-200 hover:scale-[1.03]"
        style={{
            background:
                "linear-gradient(135deg,#4849F8,#7688fa)",
            color:"#fff"
        }}
    >
        Register Now →
    </Link>

</div>
        </div>

        

        {/* ── Divider ── */}
        <div className="h-px w-full mb-6" style={{ background: "linear-gradient(90deg, transparent, rgba(72,73,248,0.15), transparent)" }} />
{/* Col 1 – Brand + acknowledgment */}
   <div className="max-w-7xl mx-auto">

    <div className="bg-white/55 backdrop-blur-md rounded-3xl border border-[#ABC4FF]/40 shadow-lg px-8 py-6 flex flex-col items-center">

       <div className="flex flex-col items-center justify-center mb-2 px-4">

    <div className="flex flex-col items-center justify-center gap-2 text-center">

        <p className="text-slate-600 text-[12px] sm:text-[13px] tracking-wide font-medium leading-relaxed">
            Only selected papers will be published in{" "}
            <strong>Scopus indexed Proceedings</strong>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-[12px] sm:text-[13px] text-slate-700">
            <a
                href="https://link.springer.com/series/15560"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-[#4849F8] underline-offset-4 transition-colors hover:text-[#4849F8]"
            >
                Springer STEAM-H (Book Proceeding )
            </a>
            <span className="hidden sm:inline text-slate-400">|</span>
            <a
                href="https://tarupublications.com/journals/jim"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-[#4849F8] underline-offset-4 transition-colors hover:text-[#4849F8]"
            >
                Journal of Interdisciplinary Mathematics (Journal)
            </a>
        </div>
    </div>

</div>

        <p
            className="text-slate-600 text-[13px] leading-7 mt-5 max-w-5xl"
            style={{ textAlign: "justify" }}
        >
            The Microsoft CMT service was used for managing the peer-reviewing process for this conference. 
            This service was provided for free by Microsoft and they bore all expenses,
             including costs for Azure cloud services as well as for software development and support
        </p>

    </div>

</div>


        {/* ── Springer Footnote ── */}
        

        {/* ── Copyright bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-[11px] tracking-wide text-center sm:text-left">
            © 2026 Poornima Institute of Engineering and Technology. All rights reserved.
          </p>
          {/* <p className="text-slate-500 text-[11px] tracking-wide text-center sm:text-right">
            Developed by{" "}
            <a
              href="https://github.com/imron88"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-colors duration-200 hover:text-[#4849F8]/85"
              style={{ color: "#4849F8" }}
            >
              @imron88
            </a>
          </p> */}
        </div>
      </div>
    </footer>
  );
};
