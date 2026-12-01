import { Link } from "react-router-dom";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import WhatsAppIcon from "../common/WhatsAppIcon";
import ctaTexture from "../../assets/images/cta_luxury_texture.svg";
import ctaBgImage from "../../assets/images/header_contact.jpg";
import {
  Phone,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Navigation,
  ExternalLink,
  Sparkles,
  Building,
  CheckCircle2,
  Radio
} from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden border-t border-[#dc2626]/25">
      {/* ============================================================== */}
      {/* BESPOKE LUXURY BACKGROUND ONLY FOR THIS SECTION                */}
      {/* Combines high-res architectural depth, tactical honeycomb SVG  */}
      {/* texture, and luminous gold & cyan ambient radial lighting.    */}
      {/* ============================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Base Architectural Background Image */}
        <img
          src={ctaBgImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center filter brightness-[0.18] contrast-[1.3] saturate-[0.7] scale-105"
        />

        {/* Deep Obsidian Multi-Tone Slate Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#101217]/96 via-[#14171d]/92 to-[#0c0e13]/98 mix-blend-multiply" />

        {/* Bespoke Honeycomb Tactical Security Texture Overlay */}
        <div
          className="absolute inset-0 opacity-65 mix-blend-screen"
          style={{
            backgroundImage: `url(${ctaTexture})`,
            backgroundSize: "120px 104px",
            backgroundRepeat: "repeat"
          }}
        />

        {/* Cinematic Ambient Gold and Cyan Radial Glow Flares */}
        <div className="absolute -top-32 left-1/4 w-[650px] h-[500px] bg-amber-500/12 rounded-full blur-[140px]" />
        <div className="absolute -bottom-32 right-1/4 w-[650px] h-[500px] bg-[#dc2626]/18 rounded-full blur-[160px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-sky-500/8 rounded-full blur-[180px]" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          badge="Kolkata Headquarters & Command Desk"
          title={
            <>
              <span className="luxury-title-gradient">Command Center &amp; </span>
              <span className="luxury-gold-shimmer">Location</span>
            </>
          }
          subtitle="Centrally stationed in Kestopur, Kolkata with round-the-clock emergency field supervisors and rapid personnel deployment across West Bengal."
        />

        {/* 2-Column Master Layout: Left Contact & Quick Dispatch, Right Live Interactive Map */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* ============================================================== */}
          {/* LEFT: Ultra-Luxury Contact & Quick Deployment Hub              */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-9 rounded-3xl border border-[#dc2626]/40 hover:border-amber-400/60 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.92),0_0_35px_rgba(110,160,172,0.18)] bg-gradient-to-b from-[#1d2936]/95 via-[#12141a]/96 to-[#0d0f13]/99 backdrop-blur-2xl relative overflow-hidden transition-all duration-500 group">
            {/* Ambient Corner Accent Glow */}
            <div className="absolute -top-16 -right-16 w-44 h-44 bg-amber-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/20 transition-all" />

            <div>
              {/* Tactical Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-950/85 border border-amber-400/40 text-amber-300 text-[11px] font-bold tracking-widest uppercase mb-5 shadow-inner">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>24/7 ACTIVE DISPATCH READY</span>
              </div>

              {/* Title & Subtitle */}
              <h3
                className="text-2xl sm:text-3xl lg:text-[32px] font-black text-white leading-tight mb-3 tracking-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Deploy Certified Guards in{" "}
                <span className="luxury-gold-shimmer">24 Hours</span>
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal mb-6">
                Connect directly with our senior Kolkata field controllers for emergency guard mobilization, armed VIP protection, bouncers, or complete healthcare facility attendants.
              </p>

              {/* Direct Calling Hotline Cards */}
              <div className="space-y-3.5 mb-6">
                {/* Primary Helpline (Gold Luxury Card) */}
                <a
                  href={`tel:${siteData.contact.primaryPhone}`}
                  className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-[#23313e]/90 to-[#19242e] hover:from-amber-500/25 hover:via-[#2b3c4c] border border-amber-400/50 hover:border-amber-400 shadow-md hover:shadow-[0_10px_25px_rgba(245,158,11,0.25)] hover:-translate-y-0.5 transition-all group/call"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-600/20 text-amber-300 border border-amber-400/50 flex items-center justify-center shadow-inner group-hover/call:scale-105 transition-transform">
                      <PhoneCall className="w-5 h-5 fill-amber-400/30" />
                    </div>
                    <div>
                      <div className="text-[10px] text-amber-300/90 uppercase font-bold tracking-wider flex items-center gap-1">
                        <span>Primary Emergency Helpline</span>
                        <Sparkles className="w-3 h-3 text-amber-400" />
                      </div>
                      <div className="text-base sm:text-lg font-black text-white group-hover/call:text-amber-300 transition-colors tracking-wide">
                        +91 {siteData.contact.primaryPhone}
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-400 text-slate-950 shadow-md group-hover/call:bg-amber-300 transition-colors">
                    Call Now
                  </span>
                </a>

                {/* Secondary Operational Line (Cyan Luxury Card) */}
                <a
                  href={`tel:${siteData.contact.secondaryPhone}`}
                  className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#dc2626]/15 via-[#23313e]/90 to-[#19242e] hover:from-[#dc2626]/25 hover:via-[#2b3c4c] border border-[#dc2626]/45 hover:border-[#f87171] shadow-md hover:shadow-[0_10px_25px_rgba(110,160,172,0.25)] hover:-translate-y-0.5 transition-all group/call"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#dc2626]/30 to-[#4a7280]/20 text-[#f87171] border border-[#dc2626]/50 flex items-center justify-center shadow-inner group-hover/call:scale-105 transition-transform">
                      <Phone className="w-5 h-5 fill-[#dc2626]/30" />
                    </div>
                    <div>
                      <div className="text-[10px] text-[#f87171] uppercase font-bold tracking-wider">
                        Field Supervisor &amp; Booking Line
                      </div>
                      <div className="text-base sm:text-lg font-black text-white group-hover/call:text-[#f87171] transition-colors tracking-wide">
                        +91 {siteData.contact.secondaryPhone}
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#dc2626] text-slate-950 shadow-md group-hover/call:bg-[#f87171] transition-colors">
                    Call Now
                  </span>
                </a>
              </div>

              {/* Physical Headquarters Address Card */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-700/70 mb-6 shadow-inner">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <span>Official Registered Headquarters</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-xs sm:text-[13px] text-white font-medium leading-relaxed">
                      {siteData.location.address}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                      <Building className="w-3 h-3 text-[#f87171] shrink-0" />
                      <span>Near Kestopur VIP Road &amp; Baguiati Main Flyover</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Luxury Action Buttons */}
            <div className="space-y-3 pt-5 border-t border-slate-700/60">
              {/* WhatsApp Instant Quote Button */}
              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-[0_12px_28px_rgba(16,185,129,0.35)] hover:shadow-[0_16px_36px_rgba(16,185,129,0.5)] transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>WhatsApp Instant Quote &amp; Dispatch</span>
              </a>

              {/* Dual Secondary Action Buttons */}
              <div className="flex items-center gap-3">
                <a
                  href={siteData.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 transition-all border border-amber-300/70 shadow-md active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>

                <Link
                  to="/contact"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#263746] hover:bg-[#32495d] text-white border border-[#dc2626]/50 hover:border-amber-400/50 shadow-md transition-all active:scale-95"
                >
                  <span>Full Directory</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </Link>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: High-Tech Live Interactive Tactical Map Display         */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-2 border-[#dc2626]/45 hover:border-amber-400/60 shadow-[0_30px_70px_rgba(0,0,0,0.9)] relative min-h-[460px] sm:min-h-[530px] bg-slate-950 group flex flex-col transition-all duration-500">
            {/* Tactical Corner HUD Accents */}
            <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-amber-400/80 z-20 pointer-events-none" />
            <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-amber-400/80 z-20 pointer-events-none" />
            <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#dc2626]/80 z-20 pointer-events-none" />
            <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#dc2626]/80 z-20 pointer-events-none" />

            {/* Embedded Live Google Maps */}
            <iframe
              title="Global Security Solution Kolkata Headquarters Map"
              src={siteData.location.mapEmbedUrl}
              className="w-full h-full min-h-[460px] sm:min-h-[530px] border-0 filter contrast-[1.08] saturate-[1.1] brightness-[0.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Top-Left: Command Center Floating Luxury Glass Badge */}
            <div className="absolute top-4 left-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/95 border border-amber-400/50 backdrop-blur-xl shadow-2xl pointer-events-none max-w-[270px] sm:max-w-xs">
              <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">GSS Kolkata Command Center</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
              </div>
              <div className="text-[11px] text-slate-300 mt-1 leading-snug">
                BD 152, Rabindra Pally, Kamal Park, Kestopur
              </div>
              <div className="text-[10px] text-amber-300/90 mt-1 font-medium flex items-center gap-1">
                <Radio className="w-3 h-3 text-amber-400 shrink-0" />
                <span>Dispatch across Kolkata, Salt Lake &amp; New Town</span>
              </div>
            </div>

            {/* Top-Right: Direct Directions Button */}
            <a
              href={siteData.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-2xl transition-all border border-amber-300/80 active:scale-95 z-10"
            >
              <Navigation className="w-3.5 h-3.5 fill-current" />
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
