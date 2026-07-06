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
            <span className="h-1.5 w-1.5 rounded-full bg-[#ABC4FF] inline-block flex-shrink-0" />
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
          className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#ABC4FF] to-[#DDF344] transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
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
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled
          ? "header-blur bg-[#0b0f19]/60 border-b border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
          : "bg-[#4849F8] border-b border-white/10"
          }`}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#ABC4FF]/60 to-transparent" />

        <div className="px-4 md:px-8 lg:px-12 min-[1350px]:px-20 py-3">
          <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-4 lg:gap-6">
            <nav className="flex items-center justify-end gap-1.5 min-[1350px]:gap-3">
              {leftLinks.map((link) => (
                <div key={link.href} className="px-2.5 py-1">
                  <NavLink href={link.href}>{link.label}</NavLink>
                </div>
              ))}
            </nav>

            <div className="flex items-center justify-center">
              <a
                href="/"
                className="flex-shrink-0 bg-white/95 hover:bg-white text-[#4849F8] px-3 py-2 rounded-xl font-medium inline-flex items-center justify-center transition-all duration-200 hover:scale-[1.03] hover:shadow-md"
                style={{ minWidth: 140, minHeight: 46 }}
              >
                <Image src={logoPath} alt="ICCMIS Logo" height={36} width={160} style={{ objectFit: "contain" }} priority />
              </a>
            </div>

            <div className="flex items-center gap-3 min-[1350px]:gap-5">
              <nav className="flex items-center gap-1.5 min-[1350px]:gap-3">
                {rightLinks.map((link) => (
                  <div key={link.href} className="px-2.5 py-1">
                    <NavLink href={link.href}>{link.label}</NavLink>
                  </div>
                ))}
              </nav>

              <a
                href="/registration"
                className="register-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 hover:scale-[1.04]"
                style={{
                  background: "linear-gradient(135deg, #ABC4FF 0%, #DDF344 100%)",
                  color: "#0b0f19",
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
          </div>

          <div className="flex lg:hidden items-center justify-between">
            <a
              href="/"
              className="bg-white/95 hover:bg-white px-2.5 py-1.5 rounded-lg inline-flex items-center justify-center"
              style={{ minWidth: 110 }}
            >
              <Image src={logoPath} alt="ICCMIS Logo" height={28} width={120} style={{ objectFit: "contain" }} priority />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              )}
            </button>
          </div>

          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-[380px] opacity-100" : "max-h-0 opacity-0"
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

              <div className="mt-3 pt-3 border-t border-white/10">
                <a
                  href="/registration"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="register-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #ABC4FF 0%, #DDF344 100%)",
                    color: "#0b0f19",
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
