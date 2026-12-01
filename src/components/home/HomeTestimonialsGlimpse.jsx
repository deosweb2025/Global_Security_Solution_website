import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import reviewsTexture from "../../assets/images/reviews_luxury_texture.svg";
import reviewsBgImage from "../../assets/images/reviews_bg.jpg";
import {
  Star,
  Quote,
  ShieldCheck,
  Building2,
  MapPin,
  Award,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";

export default function HomeTestimonialsGlimpse() {
  // Duplicate testimonials to create an infinite gapless marquee track
  const marqueeItems = [...siteData.testimonials, ...siteData.testimonials];

  return (
    <section className="py-20 sm:py-28 relative bg-[#0b0d11] border-t border-[#dc2626]/30 border-b border-[#dc2626]/25 overflow-hidden">
      {/* ============================================================== */}
      {/* BESPOKE LUXURY BACKGROUND IMAGE & LIGHTING                      */}
      {/* Twilight Corporate Headquarters Tower + Subtle Lattice Overlay */}
      {/* + Ambient Champagne Gold & Cyan illumination                  */}
      {/* ============================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Custom Cinematic Architectural Headquarters Facade Image */}
        <img
          src={reviewsBgImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center filter brightness-[0.40] contrast-[1.18] saturate-[0.95] scale-100"
        />

        {/* Deep Slate Multi-Tone Gradient Mask for Crystal-Clear Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0f13]/85 via-[#101217]/75 to-[#0b1016]/92" />

        {/* Bespoke Luxury Rhombus Diamond & Crosshair Texture Overlay */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            backgroundImage: `url(${reviewsTexture})`,
            backgroundSize: "128px 128px",
            backgroundRepeat: "repeat"
          }}
        />

        {/* Ambient Radial Golden & Cyan Lighting Flares */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-amber-500/15 via-[#dc2626]/10 to-transparent blur-[140px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-amber-400/10 blur-[130px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-[#dc2626]/16 blur-[140px]" />
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#dc2626]/14 blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/50 via-amber-400/60 to-transparent" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          badge="Verified Client Reputation"
          title={
            <>
              <span className="luxury-title-gradient">What Our Clients Say </span>
              <span className="luxury-gold-shimmer">About GSS</span>
            </>
          }
          subtitle="Real testimonials from hospital administrators, logistics managers, IT parks, and luxury event curators who rely on our vigilance every single day."
        />

        {/* Luxury Trust Metric Pills Bar */}
        <div className="mt-8 mb-10 max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e2a35]/90 border border-amber-400/35 shadow-md backdrop-blur-md">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="text-white font-semibold">4.98 / 5.0</span>
            <span className="text-slate-400 hidden sm:inline">• Average Client Rating</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e2a35]/90 border border-[#dc2626]/35 shadow-md backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-semibold">100% Police Verified</span>
            <span className="text-slate-400 hidden md:inline">Staff</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e2a35]/90 border border-[#dc2626]/35 shadow-md backdrop-blur-md">
            <Building2 className="w-4 h-4 text-[#f87171]" />
            <span className="text-white font-semibold">100+ Active Sites</span>
            <span className="text-slate-400 hidden md:inline">Across Bengal</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e2a35]/90 border border-amber-400/35 shadow-md backdrop-blur-md">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-white font-semibold">24/7 Mobile Command</span>
          </div>
        </div>
      </Container>

      {/* Edge-to-Edge Right-to-Left Luxury Scrolling Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-4 select-none">
        {/* Left Gradient Fade Mask */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 md:w-56 bg-gradient-to-r from-[#101217] via-[#101217]/85 to-transparent z-20" />

        {/* Right Gradient Fade Mask */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 md:w-56 bg-gradient-to-l from-[#101217] via-[#101217]/85 to-transparent z-20" />

        {/* Animated Marquee Track */}
        <div className="luxury-marquee-track gap-6 sm:gap-8 px-4">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="review-luxury-card w-[340px] sm:w-[410px] md:w-[450px] shrink-0 p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative group cursor-pointer"
            >
              {/* Subtle Ambient Quote Watermark */}
              <Quote className="w-12 h-12 text-amber-400/10 group-hover:text-amber-400/25 transition-colors absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Card Top Row: Star Rating & Industry Pill */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.6)]"
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-400/15 border border-amber-400/35 text-amber-300">
                      5.0 Vetted
                    </span>
                  </div>

                  {item.industry && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#161920] border border-[#dc2626]/35 text-[#f87171] group-hover:border-amber-400/40 group-hover:text-amber-200 transition-colors">
                      {item.industry}
                    </span>
                  )}
                </div>

                {/* Review Body */}
                <p className="text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed italic mb-6 font-outfit relative z-10">
                  "{item.content}"
                </p>
              </div>

              {/* Card Footer: Client Avatar, Name, Designation & Verified Badge */}
              <div className="pt-5 border-t border-slate-700/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {/* Monogram Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/25 via-slate-800 to-[#dc2626]/25 border border-amber-400/50 flex items-center justify-center text-amber-300 font-bold text-sm tracking-wider shadow-inner group-hover:scale-105 group-hover:border-amber-400 transition-all shrink-0">
                    {item.initials || item.name.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-wide group-hover:text-amber-300 transition-colors truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-amber-300/90 font-medium truncate">
                      {item.role}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400 flex items-center gap-1.5 mt-0.5 truncate">
                      <Building2 className="w-3 h-3 text-[#f87171] shrink-0" />
                      <span className="truncate">{item.organization}</span>
                      {item.location && (
                        <>
                          <span className="text-slate-600">•</span>
                          <span className="text-slate-300 flex items-center gap-0.5 shrink-0">
                            <MapPin className="w-2.5 h-2.5 text-amber-400/80" />
                            {item.location}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Verified Partner Badge */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-[10px] font-semibold tracking-wider shrink-0 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="hidden sm:inline">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Container>
        {/* Luxury 4-Pillar Verification Guarantee Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1c2630]/95 via-[#253443]/95 to-[#1c2630]/95 border border-[#dc2626]/35 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Decorative Watermark */}
          <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {/* Pillar 1 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-400 shrink-0 shadow-inner">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  100% Police Verified
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Rigorous criminal antecedent checks & verified residential address audits.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#dc2626]/15 border border-[#dc2626]/35 flex items-center justify-center text-[#f87171] shrink-0 shadow-inner">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  Surprise Night Audits
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Mobile supervisors conduct unannounced post inspections across all shifts.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  Fire & Evacuation Drill
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Hands-on training with fire extinguishers and emergency crowd management.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300 shrink-0 shadow-inner">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  Instant Replacement
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Standby reserve relief guards deployed seamlessly on 2-hour emergency notice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
