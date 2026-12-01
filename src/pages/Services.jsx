import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import { siteData } from "../data/siteData";
import WhatsAppIcon from "../components/common/WhatsAppIcon";
import {
  Shield,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Users,
} from "lucide-react";
import headerServices from "../assets/images/header_services.jpg";

export default function Services() {
  const credentials = [
    { icon: ShieldCheck, text: "100% Police Verified & Screened" },
    { icon: Clock, text: "24/7 Field Mobile Supervision" },
    { icon: Users, text: "Instant Reserve Relief Standby" },
    { icon: Shield, text: "Licensed Armed & Unarmed Force" },
  ];

  return (
    <main>
      <PageHeader
        badge="Specialized Services"
        title={
          <>
            <span className="luxury-title-gradient">Comprehensive Protection &amp; </span>
            <span className="luxury-gold-shimmer">Facility Solutions</span>
          </>
        }
        subtitle="Manned security guarding, licensed armed guards, VIP bouncers, healthcare attendants, and industrial facility protection tailored for Kolkata and West Bengal."
        breadcrumb={[{ name: "Services" }]}
        bgImage={headerServices}
      />

      {/* Main Services Section - Ultra-Luxury Redesign without Category Filter */}
      <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#14171d] via-[#181b22] to-[#12151b] border-b border-[#dc2626]/25 overflow-hidden">
        {/* Ambient atmospheric luxury glows & tactical grid */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/45 via-amber-400/55 to-transparent pointer-events-none"></div>
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[#dc2626]/12 rounded-full blur-[150px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

        <Container className="relative z-10">
          <SectionHeading
            badge="Full Service Spectrum"
            title={
              <>
                <span className="luxury-title-gradient">Trained Personnel For </span>
                <span className="luxury-gold-shimmer">Every Critical Sector</span>
              </>
            }
            subtitle="Complete integrated security deployment, certified armed protection, executive VIP escorts, healthcare attendants, and corporate facility management across Kolkata & West Bengal."
          />

          {/* Executive Trust & Capability Ribbon (Replaces Category Filter) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 mb-14 sm:mb-20">
            {credentials.map((cred, i) => {
              const Icon = cred.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-2xl glass-card border border-[#dc2626]/35 bg-slate-900/80 backdrop-blur-md shadow-md group hover:border-amber-400/50 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                    {cred.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* All 8 Specialized Service Cards with Animated Luxury Borders */}
          <div className="space-y-12 sm:space-y-16">
            {siteData.services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="service-card-animated-border rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-1.5 group"
                style={{ animationDelay: `${-index * 0.7}s` }}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-[#14171d] via-[#111318] to-[#0c0e13] ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Visual Image with Ambient Backdrop so full uniforms and faces are visible */}
                  <div
                    className={`lg:col-span-5 relative rounded-2xl overflow-hidden shadow-2xl border border-[#dc2626]/30 bg-slate-950 flex items-center justify-center h-80 sm:h-96 ${
                      index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Soft ambient blurred background */}
                    <img
                      src={service.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-125 pointer-events-none"
                    />
                    {/* Complete uncropped foreground photo */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="relative z-10 w-full h-full object-contain p-3 img-enhanced group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111318] via-[#111318]/60 to-transparent pointer-events-none z-10"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900/90 text-amber-400 border border-amber-500/40 backdrop-blur-md shadow-md flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        {service.category}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-emerald-950/85 text-emerald-400 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Active Force
                      </span>
                    </div>
                  </div>

                  {/* Service Details */}
                  <div
                    className={`lg:col-span-7 flex flex-col items-start ${
                      index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-amber-400 uppercase tracking-widest">
                      <Shield className="w-4 h-4 text-amber-400" />
                      <span>Specialized Division</span>
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-extrabold text-white mb-4 group-hover:text-amber-400 transition-colors tracking-tight leading-snug"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6 font-light">
                      {service.fullDesc}
                    </p>

                    {/* Feature Checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                      {service.features.map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/80 border border-[#dc2626]/30 text-xs sm:text-sm text-slate-200 hover:border-amber-400/40 transition-colors"
                        >
                          <div className="p-1 rounded-md bg-amber-500/20 text-amber-400 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                      <a
                        href={`tel:${siteData.contact.primaryPhone}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md transition-all active:scale-95 border border-amber-300/50"
                      >
                        <Phone className="w-3.5 h-3.5 fill-current" />
                        <span>Inquire Now</span>
                      </a>

                      <a
                        href={`https://wa.me/919477514008?text=Hello%20GSS%2C%20I%20would%20like%20to%20inquire%20about%20your%20${encodeURIComponent(
                          service.title
                        )}%20services.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white transition-all shadow-md active:scale-95 border border-emerald-400/40"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current" />
                        <span>WhatsApp Quote</span>
                      </a>

                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#f87171]/80 px-2.5 py-1 rounded-md bg-slate-800/70 border border-slate-700/60 hidden sm:inline-block ml-auto sm:ml-2">
                        Kolkata &amp; WB
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 24/7 Deployment Banner */}
      <section className="py-20 bg-[#12141a] border-t border-slate-700/60 relative overflow-hidden">
        <div className="absolute inset-0 security-pattern opacity-10 pointer-events-none"></div>
        <Container className="text-center relative z-10">
          <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl glass-card border border-[#dc2626]/35 bg-slate-900/90 shadow-2xl">
            <h3
              className="text-2xl sm:text-3xl font-black mb-3.5"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <span className="luxury-title-gradient">Need Multi-Service Deployment </span>
              <span className="luxury-gold-shimmer">for Your Facility?</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-200 mb-8 font-light leading-relaxed">
              Combine armed guards, bouncers, hospital ward attendants, and commercial housekeeping staff under a single simplified agreement with 24/7 consolidated field oversight.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 border border-amber-300/60 transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Speak to Senior Operations Head</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-500/20 border border-emerald-400/40 transition-all active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>Instant WhatsApp Dispatch</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
