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
            ? "bg-white/15 text-white"
            : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
        >
          {active && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#4fc3f7] inline-block flex-shrink-0" />
          )}
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        className={`relative text-[0.8rem] font-semibold tracking-wide transition-colors duration-200 group ${active ? "text-white" : "text-white/75 hover:text-white"
          }`}
      >
        {children}
        <span
          className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#4fc3f7] to-[#a78bfa] transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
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
          box-shadow: 0 0 18px 2px rgba(79,195,247,0.35);
        }
        .header-blur {
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
        }
      `}</style>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 header-blur ${isScrolled
          ? "bg-[#001045]/90 border-b border-white/10 shadow-[0_4px_30px_rgba(0,16,69,0.5)]"
          : "bg-[#001E80]/80 border-b border-white/5"
          }`}
      >
        {/* Subtle top accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4fc3f7]/60 to-transparent" />

        <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-3">
          {/* 3-col grid: logo | nav (centered) | CTA */}
          <div className="flex items-center justify-between gap-4 lg:grid lg:grid-cols-[auto_1fr_auto]">
            {/* Logo */}
            <a
              href="/"
              className="flex-shrink-0 bg-white/95 hover:bg-white text-[#001E80] px-3 py-2 rounded-xl font-medium inline-flex items-center justify-center transition-all duration-200 hover:scale-[1.03] hover:shadow-md"
              style={{ minWidth: 140, minHeight: 46 }}
            >
              <Image
                src={logoPath}
                alt="ICCMIS Logo"
                height={55}
                width={240}
                style={{ objectFit: "contain" }}
                priority
              />
            </a>

            {/* Desktop Navigation — centered in the middle column */}
            <nav className="hidden lg:flex items-center justify-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="px-3 py-1">
                  <NavLink href={link.href}>{link.label}</NavLink>
                </div>
              ))}
            </nav>

            {/* Right column: Register CTA (desktop only) */}
            <div className="hidden lg:flex items-center justify-end">
              <a
                href="/registration"
                className="register-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04] active:scale-95"
                style={{
                  background: "#4fc3f7",
                  color: "white",
                }}
              >
                Register Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex flex-col justify-center items-center gap-[5px] h-9 w-9 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`block h-0.5 w-5 bg-white rounded-full transition-all duration-300 origin-center ${isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
                  }`}
              />
              <span
                className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? "w-0 opacity-0" : "w-5 opacity-100"
                  }`}
              />
              <span
                className={`block h-0.5 w-5 bg-white rounded-full transition-all duration-300 origin-center ${isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                  }`}
              />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
              }`}
          >
            <nav className="pt-3 pb-4 border-t border-white/10 mt-3 flex flex-col gap-1">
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

              {/* Mobile Register CTA */}
              <div className="mt-3 pt-3 border-t border-white/10">
                <a
                  href="/registration"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="register-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #4fc3f7 0%, #a78bfa 100%)",
                    color: "#001045",
                  }}
                >
                  Register Now
                  <Image
                    src={arrowRightPath}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                  />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};
