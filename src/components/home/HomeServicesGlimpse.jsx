import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import {
  Shield,
  ArrowRight,
  UserCheck,
  Crosshair,
  HeartPulse,
  Sparkles,
  Warehouse,
  CheckCircle2,
  Coffee,
  Home
} from "lucide-react";

export default function HomeServicesGlimpse() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "Crosshair":
        return <Crosshair className="w-5 h-5 text-amber-400" />;
      case "UserCheck":
        return <UserCheck className="w-5 h-5 text-amber-400" />;
      case "HeartPulse":
        return <HeartPulse className="w-5 h-5 text-[#8bc0ce]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case "Warehouse":
        return <Warehouse className="w-5 h-5 text-[#8bc0ce]" />;
      case "Coffee":
        return <Coffee className="w-5 h-5 text-amber-400" />;
      case "Home":
        return <Home className="w-5 h-5 text-[#8bc0ce]" />;
      default:
        return <Shield className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Ambient background glow & luxury grid pattern */}
      <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[400px] bg-[#6ea0ac]/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>
      <div className="absolute -bottom-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <Container className="relative z-10">
        <SectionHeading
          badge="Specialized Capabilities"
          title={
            <>
              <span className="luxury-title-gradient">Integrated Security &amp; </span>
              <span className="luxury-gold-shimmer block sm:inline">Facility Solutions</span>
            </>
          }
          subtitle="From armed protection and bouncers to specialized hospital ward attendants and commercial go-down night guards, we cover the full security spectrum."
        />

        {/* Services Grid with Motion Stagger & Luxury Card Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {siteData.services.slice(0, 6).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
              className="service-card-animated-border rounded-2xl sm:rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-2 group flex flex-col"
              style={{ animationDelay: `${-index * 0.9}s` }}
            >
              <div className="w-full h-full bg-gradient-to-b from-slate-900/95 via-slate-900/98 to-slate-950 rounded-[calc(1rem-1px)] sm:rounded-[calc(1.5rem-1.5px)] overflow-hidden flex flex-col relative">
                {/* Image Showcase Container - Exact layout as requested by user */}
              <div className="relative h-80 sm:h-96 overflow-hidden bg-slate-950 flex items-center justify-center">
                {/* Soft ambient blurred background matching each photo */}
                <img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-125 pointer-events-none"
                />

                {/* Complete uncropped foreground photo */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="relative z-10 w-full h-full object-contain p-2 sm:p-2.5 img-enhanced group-hover:scale-105 transition-transform duration-500"
                />

                {/* Soft bottom gradient fade into card body */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent pointer-events-none z-10"></div>

                {/* Category Badge on Top-Left (Exact styling from reference) */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900/90 text-amber-400 border border-amber-500/40 backdrop-blur-md shadow-md">
                    {service.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between relative z-20">
                <div>
                  {/* Icon & Title Header */}
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-[#6ea0ac]/40 group-hover:border-amber-400/60 group-hover:from-amber-500/20 group-hover:to-slate-900 shadow-md group-hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300 shrink-0">
                      {getIcon(service.icon)}
                    </div>
                    <h3
                      className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors tracking-tight leading-snug"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-5 line-clamp-2">
                    {service.shortDesc}
                  </p>

                  {/* Key Feature Bullets with Gold Check Icons */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 2).map((feat, i) => (
                      <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Row */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors group/btn"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>

                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#8bc0ce]/80 px-2 py-0.5 rounded-md bg-slate-800/60 border border-slate-700/60">
                    Kolkata &amp; WB
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
          ))}
        </div>

        {/* View All Services Button with Golden Glow & Luxury Border */}
        <div className="text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-[0_6px_30px_rgba(245,158,11,0.35)] transition-all active:scale-95 border border-amber-300/60 group"
          >
            <span>Explore All 8 Specialized Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
