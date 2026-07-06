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
    <footer className="relative w-full overflow-hidden" style={{ background: "linear-gradient(180deg, #0A0D3A 0%, #070924 100%)" }}>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr] gap-10 mb-10">

          {/* Col 1 – Brand + acknowledgment */}
          <div className="space-y-5">
            {/* Logo pill */}
            <Link href="/" className="inline-flex bg-white/95 hover:bg-white px-3 py-2 rounded-xl transition-all duration-200 hover:scale-[1.02]" style={{ minWidth: 140 }}>
              <Image src={logoPath} alt="ICCMIS Logo" height={44} width={200} style={{ objectFit: "contain" }} />
            </Link>

            <p className="text-white/55 text-[13px] leading-relaxed" style={{ textAlign: "justify" }}>
              The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
              Provided for free by Microsoft — covering Azure cloud services, software development, and support.
            </p>

            {/* Social icons */}
            {/* <div className="flex gap-3 pt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(171,196,255,0.15)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
                >
                  <Image src={s.icon} alt={s.label} width={18} height={18} className="invert opacity-80" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Col 2 – Navigation */}
          <div className="space-y-4">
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
          <div className="space-y-4">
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

            {/* Register CTA */}
            <Link
              href="/registration"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.04] hover:shadow-lg w-full justify-center"
              style={{
                background: "#ABC4FF",
                color: "white",
                boxShadow: "0 0 0 0 rgba(171,196,255,0)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 18px 2px rgba(171,196,255,0.35)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 0 rgba(171,196,255,0)")}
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
