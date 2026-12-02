import { Link } from "react-router-dom";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import footerExecutiveTexture from "../../assets/images/footer_executive_luxury_texture.svg";
import { Phone, Mail, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0b0d11] text-slate-300 border-t border-[#dc2626]/35 overflow-hidden">
      {/* ============================================================== */}
      {/* BESPOKE FOOTER BACKGROUND & TEXTURE (EXECUTIVE DEFENSE LATTICE) */}
      {/* 160px Seamless Isometric Vault & Shield Motif + Ambient Glows  */}
      {/* ============================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Deep Obsidian Canvas Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e1015] via-[#12141a] to-[#0a0c10]" />

        {/* Executive Luxury Security Lattice Texture (Expansive 160px repeating tile) */}
        <div
          className="absolute inset-0 opacity-75 mix-blend-screen"
          style={{
            backgroundImage: `url(${footerExecutiveTexture})`,
            backgroundSize: "160px 160px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Soft Diagonal Champagne & Cyan Ambient Sheen */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 30%, rgba(110,160,172,0.15) 55%, transparent 75%, rgba(245,158,11,0.12) 100%)",
          }}
        />

        {/* Soft Radial Vignette for Content Readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, transparent 25%, rgba(13,20,29,0.45) 70%, rgba(8,12,17,0.85) 100%)",
          }}
        />

        {/* Dual Cinematic Ambient Glow Flares */}
        <div className="absolute -top-24 left-1/4 w-[600px] h-[350px] bg-amber-500/14 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[350px] bg-[#dc2626]/18 rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/50 via-amber-400/60 to-transparent" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 pt-16 pb-12 sm:pt-20 sm:pb-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Column 1: Company Profile */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-22 rounded-xl bg-gradient-to-br from-[#f87171] via-amber-500 to-red-600 p-[1.5px] shadow-[0_0_20px_rgba(245,158,11,0.25)] shrink-0">
                  <div className="w-full h-full bg-[#141414] rounded-[10px] overflow-hidden flex items-center justify-center p-0.5">
                    <img
                      src="/logo.jpeg"
                      alt="Global Security Solution Official Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div>
                  <span
                    className="text-lg font-black tracking-tight text-white uppercase block leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Global Security
                  </span>
                  <span className="text-xs tracking-widest text-amber-400 font-semibold uppercase flex items-center gap-1">
                    <span>Solution</span>
                    <Sparkles className="w-3 h-3 text-amber-400" />
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium tracking-wide block mt-0.5">
                    Always Feel Safe and Secure
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                {siteData.company.description}
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181b22]/85 border border-amber-400/40 text-amber-300 text-xs font-semibold backdrop-blur-md shadow-md">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>24/7 Operations &amp; Dispatch Active</span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
                Quick Navigation
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {siteData.navigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 text-[#dc2626] group-hover:text-amber-400 transition-colors" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Core Services */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
                Core Offerings
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Manned Security Guarding
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Armed Guards (Arms Guard)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Bouncers &amp; VIP Bodyguards
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Hospital Ward Boys &amp; Attendants
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Professional Housekeeping
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Factory &amp; Go-Down Security
                </li>
              </ul>
            </div>

            {/* Column 4: Official Contact & Kolkata Office */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
                Headquarters
              </h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-snug text-slate-200">
                    {siteData.location.address}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="flex flex-col">
                    <a
                      href={`tel:${siteData.contact.primaryPhone}`}
                      className="text-slate-100 hover:text-amber-400 transition-colors font-semibold"
                    >
                      {siteData.contact.displayPhones[0]}
                    </a>
                    <a
                      href={`tel:${siteData.contact.secondaryPhone}`}
                      className="text-slate-300 hover:text-amber-400 transition-colors"
                    >
                      {siteData.contact.displayPhones[1]}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#f87171] shrink-0" />
                  <a
                    href={`mailto:${siteData.contact.email}`}
                    className="text-slate-200 hover:text-amber-400 transition-colors break-all"
                  >
                    {siteData.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Centered Attribution Bar (no "All rights reserved", exactly centered) */}
      <div className="relative z-10 border-t border-slate-700/60 bg-[#0a0c10]/85 backdrop-blur-md py-6 px-4">
        <div className="text-center text-xs sm:text-sm text-slate-300">
          <span>Designed &amp; Developed by</span>
          <a
            href="https://www.teamdeoskolkata.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:text-red-700 transition-colors duration-300 ml-1 text-white"
          >
            Digital Exposure Online Service
          </a>
        </div>
      </div>
    </footer>
  );
}
