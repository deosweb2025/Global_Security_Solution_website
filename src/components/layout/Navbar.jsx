import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { siteData } from "../../data/siteData";
import { Phone, Menu, X } from "lucide-react";
import Container from "../common/Container";
import WhatsAppIcon from "../common/WhatsAppIcon";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Main Luxury Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${scrolled
            ? "bg-[#0d0f13]/95 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.9)] border-b border-amber-500/30 py-3 sm:py-3.5"
            : "bg-[#111318]/90 backdrop-blur-xl border-b border-amber-500/15 py-4 sm:py-4.5"
          }`}
      >
        <Container className="flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-3 group">
            {/* Official GSS Business Logo */}
            <div className="relative h-10 sm:h-11 w-20 sm:w-22 rounded-xl bg-gradient-to-br from-amber-400 via-[#dc2626] to-red-600 p-[1.5px] shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all duration-300 shrink-0">
              <div className="w-full h-full bg-[#141414] rounded-[10px] overflow-hidden flex items-center justify-center p-0.5">
                <img
                  src="/logo.jpeg"
                  alt="Global Security Solution Official Logo"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span
                className="text-lg sm:text-xl font-black tracking-tight uppercase leading-tight luxury-title-gradient"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Global Security
              </span>
              <span className="text-[10px] sm:text-xs tracking-widest font-bold uppercase flex items-center gap-1.5 mt-0.5">
                <span className="luxury-gold-shimmer">Solution</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-slate-400 text-[9px] font-medium tracking-normal normal-case">Kolkata</span>
              </span>
              <span className="text-[9px] sm:text-[10px] text-amber-200/85 font-medium tracking-wide mt-0.5">
                Always Feel Safe and Secure
              </span>
            </div>
          </Link>

          {/* Clean, Prestigious Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {siteData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-semibold tracking-wide transition-all duration-200 ${isActive
                    ? "text-amber-400"
                    : "text-slate-200 hover:text-amber-300"
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative flex flex-col items-center">
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute -bottom-2 w-6 h-[2px] bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.85)]" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Action / 24K Gold Call CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${siteData.contact.primaryPhone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:shadow-[0_0_28px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border border-amber-300/80 cursor-pointer"
            >
              <div className="p-1 rounded-full bg-slate-950/20">
                <Phone className="w-3.5 h-3.5 fill-current" />
              </div>
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-800/90 text-slate-200 hover:text-white border border-[#dc2626]/40 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md transition-all"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </Container>
      </nav>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#111318]/98 border-b border-[#dc2626]/40 backdrop-blur-2xl px-5 pt-4 pb-7 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-1.5 mb-5">
            {siteData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                    ? "text-amber-400 bg-slate-800/80 border-l-4 border-amber-400 shadow-md font-bold"
                    : "text-slate-200 hover:text-white hover:bg-slate-800/50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-700/80 flex flex-col gap-3">
            <a
              href={`tel:${siteData.contact.primaryPhone}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-lg border border-amber-300/70"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call 24/7: +91 {siteData.contact.primaryPhone}</span>
            </a>
            <a
              href={siteData.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-500/20"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
