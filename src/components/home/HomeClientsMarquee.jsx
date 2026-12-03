import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { ShieldCheck, Building2, HeartPulse, Utensils, Factory } from "lucide-react";

export default function HomeClientsMarquee() {
  // Duplicate client list for seamless, gapless infinite marquee scroll
  const marqueeClients = [...siteData.clients, ...siteData.clients];

  const sectorHighlights = [
    { icon: HeartPulse, label: "Hospitals & Clinics", accent: "text-emerald-400" },
    { icon: Utensils, label: "Hotels & Fine Dining", accent: "text-amber-400" },
    { icon: Factory, label: "Industrial & Food Parks", accent: "text-[#f87171]" },
    { icon: Building2, label: "Corporate & Education", accent: "text-amber-300" },
  ];

  return (
    <section className="py-20 sm:py-26 relative bg-gradient-to-b from-[#0e1015] via-[#11141a] to-[#1a2530] border-b border-[#dc2626]/25 overflow-hidden">
      {/* Luxury Ambient Gold & Titanium Cyan Lighting + Subtle Tactical Grid */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/50 via-amber-400/65 to-transparent pointer-events-none" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[780px] h-[340px] bg-gradient-to-b from-amber-500/12 via-[#dc2626]/10 to-transparent blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/5 -translate-y-1/2 w-[480px] h-[300px] bg-amber-500/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/5 -translate-y-1/2 w-[480px] h-[300px] bg-[#dc2626]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 security-pattern opacity-12 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Trusted Security Partner"
          title={
            <>
              <span className="luxury-title-gradient mr-2.5">Organizations We</span>
              <span className="luxury-gold-shimmer">Protect</span>
            </>
          }
          subtitle="Proudly safeguarding premier hospitals, luxury hotels, iconic restaurants, educational campuses, and industrial enterprises across Kolkata & West Bengal."
          className="mb-8 sm:mb-10"
        />

        {/* Executive Sector Pill Bar */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs sm:text-[13px]">
          {sectorHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#15181f]/90 border border-[#dc2626]/30 shadow-md backdrop-blur-md text-slate-200 font-medium"
              >
                <Icon className={`w-3.5 h-3.5 ${item.accent}`} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Edge-to-Edge Continuous Luxury Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-4 select-none">
        {/* Seamless Left & Right Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 md:w-48 bg-gradient-to-r from-[#111318] via-[#111318]/85 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 md:w-48 bg-gradient-to-l from-[#111318] via-[#111318]/85 to-transparent z-20" />

        <div className="luxury-marquee-track gap-6 sm:gap-7 px-4">
          {marqueeClients.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="service-card-animated-border w-[240px] sm:w-[270px] shrink-0 rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-2 group cursor-pointer"
              style={{ animationDelay: `${-(idx % siteData.clients.length) * 0.45}s` }}
            >
              <div className="w-full h-full rounded-[calc(1.5rem-1.5px)] p-4 bg-gradient-to-b from-[#15181f] via-[#111318] to-[#0d141c] flex flex-col justify-between relative overflow-hidden">
                {/* Subtle Top Corner Ambient Glow */}
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-amber-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/20 transition-all" />

                {/* Top Micro Status Strip */}
                <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Protected Site</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#1d2b38] text-[#f87171] border border-[#dc2626]/30 group-hover:border-amber-400/45 group-hover:text-amber-200 transition-colors">
                    {client.sector}
                  </span>
                </div>

                {/* Museum-Framed Logo Viewport */}
                <div
                  className={`w-full h-36 sm:h-40 rounded-2xl overflow-hidden flex items-center justify-center relative shadow-inner border border-white/15 ${
                    client.coverClass ? "p-0" : client.blurBackdrop ? "p-1" : "p-2"
                  } ${client.viewportBg || "bg-white"}`}
                >
                  {client.blurBackdrop && (
                    <img
                      src={client.logo}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl opacity-50 scale-125 pointer-events-none"
                    />
                  )}
                  <img
                    src={client.logo}
                    alt={`${client.name} — Global Security Solution client`}
                    loading="lazy"
                    className={`relative z-10 transition-transform duration-500 group-hover:scale-105 ${
                      client.coverClass
                        ? `w-full h-full ${client.coverClass}`
                        : "max-w-full max-h-full w-auto h-auto object-contain"
                    }`}
                  />
                </div>

                {/* Bottom Client Nameplate */}
                <div className="pt-3.5 px-1 flex items-center justify-between gap-2.5 border-t border-slate-700/40 mt-3.5">
                  <div className="min-w-0">
                    <h3
                      className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors truncate tracking-tight"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {client.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-medium block">
                      Verified GSS Client
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/35 flex items-center justify-center shrink-0 group-hover:bg-amber-400/20 group-hover:border-amber-400 transition-all">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
