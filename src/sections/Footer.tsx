"use client";
import Image from "next/image";
import Link from "next/link";

const logoPath = "/assets/pics/logo-ici.png";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Committees", href: "/committees" },
  { label: "Call for Paper", href: "/callforpaper" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsorship", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const websiteLinks = [
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "Report", href: "/report" },
  { label: "Developer", href: "https://github.com/relaxkartikey", external: true },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr] gap-[1px] bg-[#ABC4FF]/30 border border-[#ABC4FF]/40 rounded-3xl overflow-hidden shadow-lg mb-10 max-w-7xl mx-auto">

          {/* Col 1 – Brand + acknowledgment */}
          <div className="bg-white/55 backdrop-blur-md p-6 sm:p-8 space-y-5 flex flex-col justify-between transition-all duration-300 hover:bg-white/70">
            <div>
              {/* Logo pill */}
              <Link href="/" className="inline-flex bg-white/90 hover:bg-white px-3 py-2 rounded-xl border border-[#ABC4FF]/25 transition-all duration-200 hover:scale-[1.02] shadow-sm" style={{ minWidth: 140 }}>
                <Image src={logoPath} alt="ICCMIS Logo" height={44} width={200} style={{ objectFit: "contain" }} />
              </Link>

              <p className="text-slate-600 text-[13px] leading-relaxed mt-4" style={{ textAlign: "justify" }}>
                The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
                Provided for free by Microsoft — covering Azure cloud services, software development, and support.
              </p>
            </div>
          </div>

          {/* Col 2 – Navigation */}
          <div className="bg-white/55 backdrop-blur-md p-6 sm:p-8 space-y-4 transition-all duration-300 hover:bg-white/70">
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

          {/* Col 3 – Website */}
          <div className="bg-white/55 backdrop-blur-md p-6 sm:p-8 space-y-4 transition-all duration-300 hover:bg-white/70">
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

          {/* Col 4 – Organizers */}
          <div className="bg-white/55 backdrop-blur-md p-6 sm:p-8 space-y-4 flex flex-col justify-between transition-all duration-300 hover:bg-white/70">
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4849F8]">
                Organizers
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: "/assets/pics/idea.png", alt: "IDEA Organizer" },
                  { src: "/assets/pics/piet.png", alt: "PIET Organizer" },
                ].map((org) => (
                  <div
                    key={org.alt}
                    className="rounded-xl p-3 flex items-center justify-center transition-all duration-200 hover:scale-[1.03] hover:shadow-md border border-[#ABC4FF]/25 bg-white/80"
                  >
                    <Image
                      src={org.src}
                      alt={org.alt}
                      width={80}
                      height={60}
                      className="object-contain w-auto h-12"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Register CTA */}
            <Link
              href="/registration"
              className="register-glow inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.04] w-full justify-center mt-4 shadow-sm"
              style={{
                background: "linear-gradient(135deg, #4849F8 0%, #7688fa 100%)",
                color: "#ffffff",
              }}
            >
              Register Now →
            </Link>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px w-full mb-6" style={{ background: "linear-gradient(90deg, transparent, rgba(72,73,248,0.15), transparent)" }} />

        {/* ── Springer Footnote ── */}
        <div className="text-center mb-6 px-4">
          <p className="text-slate-600 text-[12px] sm:text-[13px] tracking-wide font-medium leading-relaxed max-w-4xl mx-auto">
            Publication in Springer LNNS OR CCIS proceedings is subject to Springer approval and fulfilment of quality standards.
          </p>
        </div>

        {/* ── Copyright bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-[11px] tracking-wide text-center sm:text-left">
            © 2026 Poornima Institute of Engineering and Technology. All rights reserved.
          </p>
          <p className="text-slate-500 text-[11px] tracking-wide text-center sm:text-right">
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
          </p>
        </div>
      </div>
    </footer>
  );
};
