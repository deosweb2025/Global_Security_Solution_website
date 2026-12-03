import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import AutoCounter from "../common/AutoCounter";
import {
  ShieldCheck,
  Flame,
  Clock,
  Users,
  ArrowRight,
  Phone,
  Calendar,
} from "lucide-react";
import aboutMain from "../../assets/images/about_main.jpg";
import pic25 from "../../assets/images/pic25.jpeg";

const IndianFlag = ({ className = "w-5 h-3.5" }) => (
  <svg
    viewBox="0 0 36 24"
    className={`inline-block rounded-[2px] shadow-sm ring-1 ring-white/20 shrink-0 ${className}`}
    aria-label="Indian Flag"
    role="img"
  >
    <rect width="36" height="8" y="0" fill="#FF9933" />
    <rect width="36" height="8" y="8" fill="#FFFFFF" />
    <rect width="36" height="8" y="16" fill="#138808" />
    <circle cx="18" cy="12" r="3.1" fill="none" stroke="#000080" strokeWidth="0.7" />
    <circle cx="18" cy="12" r="0.65" fill="#000080" />
    <g stroke="#000080" strokeWidth="0.35">
      <line x1="18" y1="9" x2="18" y2="15" />
      <line x1="15" y1="12" x2="21" y2="12" />
      <line x1="15.88" y1="9.88" x2="20.12" y2="14.12" />
      <line x1="20.12" y1="9.88" x2="15.88" y2="14.12" />
    </g>
  </svg>
);

export default function HomeAboutGlimpse() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "100% Police Verified & Screened",
      desc: "Every guard, bouncer, and hospital attendant undergoes strict background and fitness clearance.",
      badge: "Vetted Staff",
    },
    {
      icon: Flame,
      title: "Fire Safety & Evacuation Drills",
      desc: "Hands-on certified drills covering fire extinguisher handling, wind analysis, and ward evacuation.",
      badge: "Certified",
    },
    {
      icon: Clock,
      title: "24/7 Field Supervision Squads",
      desc: "Day and night mobile inspection teams ensuring all deployed security posts remain vigilant.",
      badge: "24/7 Patrol",
    },
    {
      icon: Users,
      title: "Integrated Facility & Manpower Force",
      desc: "Seamless combination of manned security, VIP bouncers, housekeeping, and hospital ward boys.",
      badge: "Full Force",
    },
  ];

  return (
    <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#15181f] via-[#181b22] to-[#161920] border-y border-[#dc2626]/25 overflow-hidden">
      {/* Luxury Ambient Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#dc2626]/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* LEFT: Clean Luxury Dual-Card Visual Showcase (Zero Text Clutter, High-End Photography) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 relative pb-10 sm:pb-12 pr-4 sm:pr-8 max-w-lg lg:max-w-none mx-auto lg:mx-0 w-full"
          >
            {/* Primary Visual Showcase Card (Clean full-bleed photographic card) */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#dc2626]/45 shadow-[0_25px_60px_rgba(0,0,0,0.65)] bg-slate-950 aspect-[4/5] group">
              <img
                src={aboutMain}
                alt="Global Security Solution elite uniformed security officers"
                className="w-full h-full object-cover object-center img-enhanced group-hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle ambient border shine */}
              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
            </div>

            {/* Overlapping Secondary Card: VIP Bouncers & Event Protection Squad */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-4 lg:-right-6 z-20 w-[58%] sm:w-64 md:w-72 aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-slate-950 group"
            >
              <img
                src={pic25}
                alt="Global Security Solution VIP Bouncers & Event Protection Squad"
                className="w-full h-full object-cover object-center img-enhanced group-hover:scale-105 transition-transform duration-500"
              />
              {/* Subtle ambient border shine */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Luxury Editorial Content & Capability Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start pt-6 lg:pt-0"
          >
            {/* Elegant Micro-Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111318]/90 border border-amber-400/40 text-xs font-semibold text-amber-300 mb-4 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="uppercase tracking-widest text-[11px]">About Us • GSS</span>
            </div>

            {/* Headline - Modern Luxury Outfit Font */}
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <span className="luxury-title-gradient">Global Security</span> <br />
              <span className="luxury-gold-shimmer">
                Solution (GSS)
              </span>
            </h2>

            {/* Patriotic Salute & Incorporation Strip */}
            <div className="border-l-2 border-amber-500/80 pl-3.5 py-2.5 mb-5 bg-[#111318]/80 rounded-r-xl pr-3.5 border border-amber-500/25 shadow-sm w-full flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-sm sm:text-base font-bold text-amber-400 inline-flex items-center gap-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <IndianFlag />
                <span>জয় হিন্দ, জয় ভারত</span>
                <IndianFlag />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold shrink-0">
                <Calendar className="w-3 h-3 text-amber-400" />
                <span>Inc: 7th Dec 2023</span>
              </span>
            </div>

            {/* Official About Us Copy (Matching About Page) */}
            <div className="space-y-3 text-sm sm:text-[15px] text-slate-200 leading-relaxed font-light mb-6 max-w-xl">
              <p>
                <strong className="font-semibold text-white">Global Security Solution (GSS)</strong> is a professional security service provider established on <strong className="font-semibold text-amber-300">7th December 2023</strong>, with a commitment to protecting people, properties and businesses.
              </p>
              <p>
                We provide comprehensive security solutions for industrial establishments, factories, corporate offices, hospitals, residential complexes, commercial buildings and other organizations across Kolkata &amp; West Bengal.
              </p>
              <p className="text-xs sm:text-sm italic text-amber-200/90 border-l-2 border-amber-400/50 pl-3">
                "At Global Security Solution, we believe that security is not just a service; it is a responsibility. We strive to protect what matters most to our clients."
              </p>
            </div>

            {/* 4 Premium Capability Cards in 2x2 Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full mb-8">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="p-4 rounded-2xl bg-slate-900/70 border border-[#dc2626]/25 hover:border-amber-500/50 hover:bg-[#253645]/80 transition-all duration-300 group shadow-md"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="p-2 rounded-xl bg-[#283b4c] text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shadow-sm">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#f87171] bg-slate-950/80 px-2 py-0.5 rounded-md border border-slate-700/60">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Statistics Strip with Auto Count Animation */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full p-4 rounded-2xl bg-slate-950/70 border border-slate-700/70 mb-8 backdrop-blur-md">
              <div className="text-center border-r border-slate-800">
                <div className="text-lg sm:text-xl font-black text-amber-400 font-mono">
                  <AutoCounter value="24/7" duration={2} />
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-300">Deployment</div>
              </div>
              <div className="text-center border-r border-slate-800">
                <div className="text-lg sm:text-xl font-black text-white font-mono">
                  <AutoCounter value="100%" duration={2} />
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-300">Vetted</div>
              </div>
              <div className="text-center border-r border-slate-800">
                <div className="text-lg sm:text-xl font-black text-amber-400 font-mono">
                  <AutoCounter value="15+" duration={2} />
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-300">Roles</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-black text-white font-mono">
                  <AutoCounter value="100s" duration={2} />
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-300">Bengal-Wide</div>
              </div>
            </div>

            {/* Luxury Action CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-[0_4px_25px_rgba(245,158,11,0.25)] transition-all active:scale-95 border border-amber-300/60 group"
              >
                <span>Explore Our Story & Standards</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-[#2b3e4f] border border-[#dc2626]/40 hover:text-white transition-all backdrop-blur-md"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call: {siteData.contact.displayPhones[0]}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
