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
        className={`relative text-[0.76rem] min-[1300px]:text-[0.82rem] font-semibold tracking-wide transition-colors duration-200 group whitespace-nowrap ${active ? "text-white" : "text-white/75 hover:text-white"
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
          ? "bg-[#001045]/55 border-b border-white/15 shadow-[0_8px_32px_rgba(0,16,69,0.25)]"
          : "bg-[#001E80]/35 border-b border-white/10"
          }`}
      >
        {/* Subtle top accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4fc3f7]/60 to-transparent" />

        <div className="px-4 md:px-8 lg:px-12 min-[1350px]:px-20 py-3">
          {/* Main Navigation Row */}
          {/* Desktop Layout (1200px and up) */}
          <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-4 lg:gap-6">
            {/* Column 1: Left Navigation links */}
            <nav className="flex items-center justify-end gap-1.5 min-[1350px]:gap-3">
              {leftLinks.map((link) => (
                <div key={link.href} className="px-2.5 py-1">
                  <NavLink href={link.href}>{link.label}</NavLink>
                </div>
              ))}
            </nav>

            {/* Column 2: Centered Logo */}
            <div className="flex items-center justify-center">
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
            </div>

            {/* Column 3: Right Navigation links + Register CTA */}
            <div className="flex items-center justify-between gap-4">
              <nav className="flex items-center gap-1.5 min-[1350px]:gap-3">
                {rightLinks.map((link) => (
                  <div key={link.href} className="px-2.5 py-1">
                    <NavLink href={link.href}>{link.label}</NavLink>
                  </div>
                ))}
              </nav>
              <div className="flex items-center justify-end">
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
            </div>
          </div>

          {/* Mobile/Tablet Layout (below 1200px) */}
          <div className="flex items-center justify-between w-full lg:hidden relative">
            {/* Left placeholder for centering */}
            <div className="w-9" />

            {/* Center Logo */}
            <a
              href="/"
              className="flex-shrink-0 bg-white/95 hover:bg-white text-[#001E80] px-2.5 py-1.5 rounded-xl font-medium inline-flex items-center justify-center transition-all duration-200 hover:scale-[1.02] hover:shadow-sm"
              style={{ minWidth: 120, minHeight: 38 }}
            >
              <Image
                src={logoPath}
                alt="ICCMIS Logo"
                height={45}
                width={180}
                style={{ objectFit: "contain" }}
                priority
              />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="flex flex-col justify-center items-center gap-[5px] h-9 w-9 rounded-lg hover:bg-white/10 transition-colors"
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
