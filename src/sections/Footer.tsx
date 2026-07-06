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
    <footer className="relative w-full overflow-hidden" style={{ background: "linear-gradient(180deg, #0b0f19 0%, #05070c 100%)" }}>
      {/* Top gradient separator matching navbar */}
      <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(171,196,255,0.6), rgba(221,243,68,0.6), transparent)" }} />

      {/* Subtle grid bg */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(171,196,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(171,196,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #ABC4FF, transparent 70%)" }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #DDF344, transparent 70%)" }} />

      <div className="relative z-10 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 pt-12 pb-6">

        {/* ── Main grid ── */}
        {/* ── Main bento grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr] gap-[1px] bg-[#ABC4FF]/15 border border-[#ABC4FF]/20 rounded-3xl overflow-hidden shadow-2xl mb-10 max-w-7xl mx-auto">

          {/* Col 1 – Brand + acknowledgment */}
          <div className="bg-[#0b0f19]/60 backdrop-blur-sm p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div>
              {/* Logo pill */}
              <Link href="/" className="inline-flex bg-white/95 hover:bg-white px-3 py-2 rounded-xl transition-all duration-200 hover:scale-[1.02]" style={{ minWidth: 140 }}>
                <Image src={logoPath} alt="ICCMIS Logo" height={44} width={200} style={{ objectFit: "contain" }} />
              </Link>

              <p className="text-white/55 text-[13px] leading-relaxed mt-4" style={{ textAlign: "justify" }}>
                The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
                Provided for free by Microsoft — covering Azure cloud services, software development, and support.
              </p>
            </div>
          </div>

          {/* Col 2 – Navigation */}
          <div className="bg-[#0b0f19]/60 backdrop-blur-sm p-6 sm:p-8 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: "#ABC4FF" }}>
              Navigation
            </h3>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-2 text-white/55 text-sm hover:text-white transition-colors duration-200"
                >
                  <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 – Website */}
          <div className="bg-[#0b0f19]/60 backdrop-blur-sm p-6 sm:p-8 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: "#DDF344" }}>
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
                    className="group flex items-center gap-2 text-white/55 text-sm hover:text-white transition-colors duration-200"
                  >
                    <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="group flex items-center gap-2 text-white/55 text-sm hover:text-white transition-colors duration-200"
                  >
                    <span className="h-px w-3 rounded-full transition-all duration-300 group-hover:w-5" style={{ background: "linear-gradient(90deg,#ABC4FF,#DDF344)" }} />
                    {l.label}
                  </Link>
                )
              ))}
            </nav>
          </div>

          {/* Col 4 – Organizers */}
          <div className="bg-[#0b0f19]/60 backdrop-blur-sm p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: "#ABC4FF" }}>
                Organizers
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: "/assets/pics/idea.png", alt: "IDEA Organizer" },
                  { src: "/assets/pics/piet.png", alt: "PIET Organizer" },
                ].map((org) => (
                  <div
                    key={org.alt}
                    className="rounded-xl p-3 flex items-center justify-center transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
                    style={{ background: "rgba(255,255,255,0.95)" }}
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
              className="register-glow inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.04] w-full justify-center mt-4"
              style={{
                background: "linear-gradient(135deg, #ABC4FF 0%, #DDF344 100%)",
                color: "#0b0f19",
              }}
            >
              Register Now →
            </Link>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px w-full mb-6" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)" }} />

        {/* ── Springer Footnote ── */}
        <div className="text-center mb-6 px-4">
          <p className="text-white/60 text-[12px] sm:text-[13px] tracking-wide font-medium leading-relaxed max-w-4xl mx-auto">
            Publication in Springer LNNS OR CCIS proceedings is subject to Springer approval and fulfilment of quality standards.
          </p>
        </div>

        {/* ── Copyright bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-[11px] tracking-wide text-center sm:text-left">
            © 2026 Poornima Institute of Engineering and Technology. All rights reserved.
          </p>
          <p className="text-white/30 text-[11px] tracking-wide text-center sm:text-right">
            Developed by{" "}
            <a
              href="https://github.com/imron88"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition-colors duration-200 hover:text-white"
              style={{ color: "#ABC4FF" }}
            >
              @imron88
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
