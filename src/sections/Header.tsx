"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const arrowRightPath = "/assets/arrow-right.svg";
const logoPath = "/assets/pics/logo-ici.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Committees", href: "/committees" },
  { label: "Call for Paper", href: "/callforpaper" },
  { label: "Special Sessions", href: "/call-for-special-session" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsorship", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActivePage = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const leftLinks = navLinks.slice(0, 4);
  const rightLinks = navLinks.slice(4);

  const NavLink = ({
    href,
    children,
    onClick,
    mobile = false,
  }: {
    href: string;
    children: React.ReactNode;
    onClick?: () => void;
    mobile?: boolean;
  }) => {
    const active = isActivePage(href);
    if (mobile) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 ${active
            ? "bg-[#ABC4FF]/20 text-[#0b0f19]"
            : "text-[#0b0f19]/80 hover:bg-[#ABC4FF]/10 hover:text-[#0b0f19]"
            }`}
        >
          {active && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#4849F8] inline-block flex-shrink-0" />
          )}
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        className={`relative text-[0.76rem] min-[1300px]:text-[0.82rem] font-semibold tracking-wide transition-colors duration-200 group whitespace-nowrap ${active ? "text-[#0b0f19]" : "text-[#0b0f19]/75 hover:text-[#0b0f19]"
          }`}
      >
        {children}
        <span
          className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#4849F8] to-[#ABC4FF] transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
            }`}
        />
      </a>
    );
  };

  return (
    <>
      {/* Inline styles for animations */}
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-6px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .nav-animate { animation: slideDown 0.22s ease forwards; }
        .mobile-link-animate { animation: fadeInLeft 0.2s ease forwards; }
        .register-glow:hover {
          box-shadow: 0 0 18px 2px rgba(171,196,255,0.35);
        }
        .header-blur {
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
        }
      `}</style>

      <header
        className="sticky top-0 z-50 w-full transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto"
      >
        <div className="hidden lg:flex items-center justify-between border border-[#ABC4FF]/45 rounded-2xl bg-[#f0f4ff]/85 backdrop-blur-md overflow-hidden shadow-xl h-16">
          {/* Logo on the Left */}
          <div className="h-full flex items-center px-6 border-r border-[#ABC4FF]/30 bg-white/50">
            <a href="/" className="hover:scale-105 transition-transform duration-200 flex-shrink-0 flex items-center">
              <Image src={logoPath} alt="ICCMIS Logo" height={32} width={130} style={{ objectFit: "contain" }} priority />
            </a>
          </div>

          {/* Navigation Links in the Center/Middle */}
          <div className="flex h-full items-center flex-grow justify-center">
            {navLinks.map((link, idx) => (
              <div
                key={link.href}
                className={`h-full flex items-center px-3 xl:px-4 hover:bg-[#ABC4FF]/10 transition-colors ${
                  idx < navLinks.length - 1 ? "border-r border-[#ABC4FF]/15" : ""
                }`}
              >
                <NavLink href={link.href}>{link.label}</NavLink>
              </div>
            ))}
          </div>

          {/* Register CTA on the Right */}
          <div className="h-full flex items-center border-l border-[#ABC4FF]/30 px-4 bg-white/50">
            <a
              href="/registration"
              className="register-glow inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04]"
              style={{
                background: "linear-gradient(135deg, #4849F8 0%, #7688fa 100%)",
                color: "#ffffff",
              }}
            >
              Register
              <Image
                src={arrowRightPath}
                alt=""
                width={12}
                height={12}
                className="h-3 w-3 invert brightness-0"
              />
            </a>
          </div>
        </div>

        <div className="flex lg:hidden items-center justify-between border border-[#ABC4FF]/45 rounded-2xl bg-[#f0f4ff]/85 backdrop-blur-md px-4 py-3 h-14 shadow-lg">
          <a
            href="/"
            className="bg-white/95 hover:bg-white px-2 py-1 rounded-lg inline-flex items-center justify-center"
            style={{ minWidth: 90 }}
          >
            <Image src={logoPath} alt="ICCMIS Logo" height={24} width={100} style={{ objectFit: "contain" }} priority />
          </a>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-[#0b0f19] hover:bg-[#ABC4FF]/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out mt-2 ${isMobileMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <nav className="p-4 border border-[#ABC4FF]/40 rounded-2xl bg-white/95 backdrop-blur-md flex flex-col gap-1 shadow-2xl">
            {navLinks.map((link, i) => (
              <div
                key={link.href}
                style={{ animationDelay: `${i * 35}ms` }}
                className={isMobileMenuOpen ? "mobile-link-animate" : ""}
              >
                <NavLink
                  href={link.href}
                  mobile
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </div>
            ))}

            <div className="mt-3 pt-3 border-t border-slate-200">
              <a
                href="/registration"
                onClick={() => setIsMobileMenuOpen(false)}
                className="register-glow w-full justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #4849F8 0%, #7688fa 100%)",
                  color: "#ffffff",
                }}
              >
                Register Now
                <Image
                  src={arrowRightPath}
                  alt=""
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5 invert brightness-0"
                />
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};
