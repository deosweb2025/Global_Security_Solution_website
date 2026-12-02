import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import AutoCounter from "../components/common/AutoCounter";
import WhatsAppIcon from "../components/common/WhatsAppIcon";
import { siteData } from "../data/siteData";
import {
  ShieldCheck,
  Flame,
  Users,
  Clock,
  Phone,
  Award,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Eye,
  Target,
  HeartHandshake,
} from "lucide-react";
import pic2 from "../assets/images/pic2.jpeg";
import pic7 from "../assets/images/pic7.jpeg";
import pic8 from "../assets/images/pic8.jpeg";
import pic10 from "../assets/images/pic10.jpeg";
import hero2 from "../assets/images/hero2.jpg";
import headerAbout from "../assets/images/header_about.jpg";

const IndianFlag = ({ className = "w-6 h-4" }) => (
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

export default function About() {
  return (
    <main>
      <PageHeader
        badge="About Global Security Solution"
        title={
          <>
            <span className="luxury-title-gradient">Discipline. Vigilance. </span>
            <span className="luxury-gold-shimmer">Trust.</span>
          </>
        }
        subtitle="Kolkata's dedicated private security, armed guarding, bouncer, and healthcare facility support organization."
        breadcrumb={[{ name: "About Us" }]}
        bgImage={headerAbout}
      />

      {/* Main Philosophy & Background - Ultra Premium Redesign */}
      <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#15181f] via-[#181b22] to-[#161920] border-b border-[#dc2626]/20 overflow-hidden">
        {/* Ambient Atmospheric Lighting */}
        <div className="absolute top-1/3 -left-36 w-[450px] h-[450px] bg-[#dc2626]/12 rounded-full blur-[130px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-36 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none"></div>
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-24">
            
            {/* 1. Header Block (Badge & Title) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* Micro-Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-[#dc2626]/35 text-xs font-semibold text-[#f87171] mb-4 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span className="uppercase tracking-widest text-[11px]">Our Heritage &amp; Philosophy</span>
              </div>

              {/* Title */}
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] mb-2 sm:mb-4 drop-shadow-md"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <span className="luxury-title-gradient">Setting Uncompromising</span> <br />
                <span className="luxury-gold-shimmer">Standards for Security in Bengal</span>
              </h2>
            </motion.div>

            {/* 2. Visual Showcase: Dual-Card Image & Accreditation Plaque (Order 2 on Mobile, Right Column on Desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="order-2 lg:order-none lg:col-span-5 lg:row-span-2 lg:self-center relative pb-10 sm:pb-12 pl-3 sm:pl-0 pr-2 sm:pr-6 max-w-md sm:max-w-lg lg:max-w-none mx-auto lg:mx-0 w-full my-4 lg:my-0"
            >
              {/* Primary Anchor Card: Commanding Security Officer (Recently Created) */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#dc2626]/45 shadow-[0_25px_60px_rgba(0,0,0,0.7)] bg-slate-950 aspect-[4/5] group">
                <img
                  src={pic10}
                  alt="Global Security Solution commanding tactical officer"
                  className="w-full h-full object-cover object-center img-enhanced group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
              </div>

              {/* Overlapping Secondary Card: 24/7 Tactical Patrol Squad (Visible on Mobile & Desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-8 lg:-left-10 z-20 w-[54%] sm:w-60 md:w-64 aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#dc2626]/60 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-slate-950 group"
              >
                <img
                  src={hero2}
                  alt="Global Security Solution 24/7 Tactical Patrol Unit"
                  className="w-full h-full object-cover object-center img-enhanced group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
              </motion.div>

              {/* Floating Luxury Official Accreditation Plaque */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -top-4 -right-1 sm:-top-6 sm:-right-4 z-30 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-950/95 border border-amber-500/40 shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl flex items-center gap-2.5 sm:gap-3.5 max-w-[210px] sm:max-w-[260px]"
              >
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 shadow-md shrink-0">
                  <Award className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <span>GSS Kolkata</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <div className="text-[10px] text-amber-300 font-medium">
                    Govt. Compliant &amp; Police Verified
                  </div>
                  <div className="text-[9px] text-slate-400 mt-0.5">
                    Kestopur, Kolkata 700101
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* 3. The Font Content Block (Quote, Body Text, Stats, Badges - Order 3 on Mobile, Row 2 Left Column on Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="order-3 lg:order-none lg:col-span-7 flex flex-col items-start"
            >
              {/* Editorial Quote Callout & Patriotic Salute */}
              <div className="border-l-2 border-amber-500/80 pl-4 py-3 mb-6 bg-[#111318]/80 rounded-r-xl pr-4 border border-amber-500/25 shadow-md w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p
                  className="text-base sm:text-lg text-slate-100 font-bold tracking-wide inline-flex items-center gap-2.5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <IndianFlag />
                  <span className="text-amber-400">জয় হিন্দ, জয় ভারত</span>
                  <IndianFlag />
                </p>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Incorporated: 7th December 2023</span>
                </span>
              </div>

              {/* Body Text */}
              <div className="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed font-light mb-8 max-w-2xl">
                <p>
                  <strong className="font-semibold text-white">Global Security Solution (GSS)</strong> is a professional security service provider established on <strong className="font-semibold text-amber-300">7th December 2023</strong>, with a commitment to protecting people, properties and businesses.
                </p>
                <p>
                  We provide comprehensive security solutions for industrial establishments, factories, corporate offices, hospitals, residential complexes, commercial buildings and other organizations across Kolkata &amp; West Bengal.
                </p>
              </div>

              {/* Stat Counters with Luxury Styling & Auto Count Animation */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/70 border border-[#dc2626]/30 w-full mb-6 backdrop-blur-md shadow-lg">
                {siteData.about.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight">
                      <AutoCounter value={stat.value} duration={2} />
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-300 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Tenet Tags */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300 font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-200 shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Police &amp; Crime Record Verified
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-200 shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Certified Fire Extinguisher Drills
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-200 shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  24/7 Mobile Night Supervision
                </span>
              </div>
            </motion.div>
          </div>

          {/* Official GSS Charter: Key Services, Vision, Mission, Core Values & Promise */}
          <div className="pt-16 sm:pt-20 pb-16 sm:pb-20 border-t border-slate-700/60 relative">
            <SectionHeading
              badge="Official Company Charter"
              title={
                <>
                  <span className="luxury-title-gradient mr-2">Global Security</span>
                  <span className="luxury-gold-shimmer">Solution (GSS)</span>
                </>
              }
              subtitle="Date of Incorporation: 7th December 2023 — Dedicated to protecting what matters most to our clients."
            />

            {/* Vision & Mission Dual Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
              <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#171a22] via-[#12151b] to-[#0c0e13] border border-amber-400/35 shadow-xl relative overflow-hidden group">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-outfit">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                  To become a trusted and recognized security service provider by maintaining professionalism, reliability and high standards of security management.
                </p>
              </div>

              <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#171a22] via-[#12151b] to-[#0c0e13] border border-amber-400/35 shadow-xl relative overflow-hidden group">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-outfit">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                  To create a safe and secure environment for every client through dedicated security personnel and dependable security solutions.
                </p>
              </div>
            </div>

            {/* Key Services & Core Values Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10">
              {/* Our Key Services (10 items) */}
              <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#171a22] via-[#12151b] to-[#0c0e13] border border-amber-400/30 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="w-6 h-6 text-amber-400" />
                  <h3 className="text-xl sm:text-2xl font-black text-white font-outfit">
                    Our Key Services
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Industrial & Factory Security",
                    "Corporate & Office Security",
                    "Residential & Apartment Security",
                    "Armed Security & Gunman Services",
                    "Lady Security Guards & Lady Bouncers",
                    "VIP & Executive Escort Security",
                    "Event Security Management",
                    "Gate Management & Access Control",
                    "CCTV Surveillance & Monitoring",
                    "Security Patrolling Services",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0e1015] border border-slate-800/80 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Core Values (5 items) */}
              <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#171a22] via-[#12151b] to-[#0c0e13] border border-amber-400/30 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Award className="w-6 h-6 text-amber-400" />
                    <h3 className="text-xl sm:text-2xl font-black text-white font-outfit">
                      Our Core Values
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      "Discipline & Integrity",
                      "Professionalism",
                      "Reliability & Responsibility",
                      "Client Satisfaction",
                      "Safety & Security",
                    ].map((value, idx) => (
                      <div
                        key={value}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0e1015] border border-slate-800/80 text-sm font-medium text-slate-100"
                      >
                        <span className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Our Promise & Official Sign-off */}
            <div className="p-7 sm:p-10 rounded-3xl bg-gradient-to-r from-[#14171d] via-[#181b22] to-[#14171d] border border-amber-400/45 shadow-2xl text-center relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
                <HeartHandshake className="w-4 h-4 text-amber-400" />
                <span>Our Promise</span>
              </div>
              <p
                className="max-w-3xl mx-auto text-base sm:text-xl text-slate-100 leading-relaxed font-medium mb-6"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                "At Global Security Solution, we believe that security is not just a service; it is a responsibility. We strive to protect what matters most to our clients."
              </p>
              <div className="pt-4 border-t border-slate-700/60 flex flex-col items-center gap-1">
                <span className="text-sm sm:text-base font-black tracking-wider text-white uppercase font-outfit">
                  GLOBAL SECURITY SOLUTION (GSS)
                </span>
                <span className="text-xs sm:text-sm font-semibold italic text-amber-200/90 tracking-wide">
                  Always Feel Safe and Secure
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-400 inline-flex items-center gap-2.5 mt-0.5">
                  <IndianFlag />
                  <span>জয় হিন্দ, জয় ভারত।</span>
                  <IndianFlag />
                </span>
              </div>
            </div>
          </div>

          {/* Pillars of Operational Excellence */}
          <div className="pt-16 sm:pt-20 border-t border-slate-700/60 relative">
            {/* Ambient Background Flares */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-[#dc2626]/15 rounded-full blur-[140px] pointer-events-none -z-10" />

            <SectionHeading
              badge="Our Core Pillars & Mandate"
              title={
                <>
                  <span className="luxury-title-gradient">Why Enterprises </span>
                  <span className="luxury-gold-shimmer">Rely On GSS</span>
                </>
              }
              subtitle="Every deployment is backed by state police verification, certified emergency fire drill training, and round-the-clock unannounced mobile night supervision across Bengal."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 mt-12">
              {[
                {
                  number: "01",
                  title: "100% Police Verified",
                  tag: "Security Vetting",
                  icon: ShieldCheck,
                  desc: "Every guard and attendant undergoes thorough state police background check, permanent address audit, and zero-tolerance character vetting before stepping on-site.",
                  highlight: "Police Clearance Record",
                },
                {
                  number: "02",
                  title: "Fire Safety Certified",
                  tag: "Emergency Drills",
                  icon: Flame,
                  desc: "Hands-on certified training in operating ABC dry powder and CO2 fire extinguishers, hospital ward evacuation, and crowd panic de-escalation.",
                  highlight: "Certified Extinguisher Drills",
                },
                {
                  number: "03",
                  title: "24/7 Field Supervision",
                  tag: "Night Patrols",
                  icon: Clock,
                  desc: "Random day and night surprise inspections by senior mobile patrol officers to verify alert postures, visitor logs, and perimeter punctuality.",
                  highlight: "Unannounced Mobile Audits",
                },
                {
                  number: "04",
                  title: "Integrated Manpower",
                  tag: "Unified Contract",
                  icon: Users,
                  desc: "Single-vendor convenience for certified manned security guards, VIP bouncers, specialized hospital ward attendants, and commercial housekeeping.",
                  highlight: "Consolidated SLA & Invoicing",
                },
              ].map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.number}
                    className="p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#212d3a]/92 via-[#1a2531]/96 to-[#121a22]/98 border border-[#dc2626]/35 hover:border-amber-400/65 shadow-[0_18px_45px_-12px_rgba(10,16,22,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.95),0_0_35px_rgba(245,158,11,0.25)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between relative group overflow-hidden"
                  >
                    {/* Watermark Pillar Number */}
                    <span className="absolute top-5 right-6 text-4xl sm:text-5xl font-black text-slate-700/25 group-hover:text-amber-400/20 transition-colors pointer-events-none font-outfit select-none">
                      {pillar.number}
                    </span>

                    {/* Ambient Corner Glow on Hover */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 bg-amber-400/0 group-hover:bg-amber-400/12 rounded-full blur-xl transition-all duration-500 pointer-events-none" />

                    <div>
                      {/* Top Row: Icon Container & Tag Pill */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-800 to-[#dc2626]/20 border border-amber-400/40 group-hover:border-amber-400 flex items-center justify-center text-amber-300 group-hover:text-amber-200 shadow-inner group-hover:scale-105 transition-all duration-300">
                          <IconComponent className="w-7 h-7" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#12151b] border border-[#dc2626]/35 text-[#f87171] group-hover:border-amber-400/40 group-hover:text-amber-300 transition-colors">
                          {pillar.tag}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-amber-300 transition-colors font-outfit tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                        {pillar.desc}
                      </p>
                    </div>

                    {/* Card Footer: Verified Guarantee Highlight */}
                    <div className="pt-4 mt-6 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium group-hover:text-slate-200 transition-colors">
                        {pillar.highlight}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Real Ground Deployment Showcase - Ultra-Luxury Redesign */}
      <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#14171d] via-[#181b22] to-[#12151b] border-y border-[#dc2626]/25 overflow-hidden">
        {/* Ambient atmospheric luxury glows & tactical grid */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/45 via-amber-400/55 to-transparent pointer-events-none"></div>
        <div className="absolute -top-32 left-1/4 w-[550px] h-[550px] bg-[#dc2626]/12 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="absolute -bottom-32 right-1/4 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

        <Container className="relative z-10">
          <SectionHeading
            badge="Training & Execution"
            title={
              <>
                <span className="luxury-title-gradient">Real Training. Real Personnel. </span>
                <span className="luxury-gold-shimmer">Real Vigilance.</span>
              </>
            }
            subtitle="Take a look at our on-site fire drill training and full squad deployments across West Bengal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 mb-14">
            {[
              {
                id: "drill",
                image: pic2,
                badge: "On-Site Drill",
                sub: "Disaster Preparedness",
                title: "Fire & Safety Hazard Drills",
                desc: "All personnel undergo rigorous practical training in extinguisher pin pulling, CO2 discharge, wind direction assessment, and swift patient/ward evacuation.",
                features: [
                  "Hands-on ABC Dry Powder & CO2 Drills",
                  "Hospital & High-Rise Ward Evacuation Protocol",
                ],
              },
              {
                id: "squad",
                image: pic7,
                badge: "Squad Formation",
                sub: "Tactical Guarding",
                title: "Male & Female Security Squads",
                desc: "Impeccably uniformed security officers with shoulder lanyards, whistles, and official crests providing commanding visual authority and deterrent posture.",
                features: [
                  "100% Police Verified & Antecedent Screened",
                  "Surprise Night Patrols & Supervisor Audits",
                ],
              },
              {
                id: "facility",
                image: pic8,
                badge: "Combined Force",
                sub: "Healthcare & Facility",
                title: "Security & Ward Attendants",
                desc: "Complete workforce coordination uniting manned guarding vigilance with sterile healthcare assistance, patient mobility care, and facility sanitization.",
                features: [
                  "Single-Vendor Facility & Guarding Solution",
                  "Strict Grooming, Punctuality & Reliever Standby",
                ],
              },
            ].map((card, index) => (
              <div
                key={card.id}
                className="service-card-animated-border rounded-2xl sm:rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-2 group flex flex-col"
                style={{ animationDelay: `${-index * 1.2}s` }}
              >
                <div className="w-full h-full bg-gradient-to-b from-[#14171d] via-[#111318] to-[#0c0e13] rounded-[calc(1rem-1px)] sm:rounded-[calc(1.5rem-1.5px)] overflow-hidden flex flex-col relative">
                  {/* Visual Image Showcase with ambient blur backdrop */}
                  <div className="relative h-80 sm:h-92 overflow-hidden bg-slate-950 flex items-center justify-center">
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-125 pointer-events-none"
                    />
                    <img
                      src={card.image}
                      alt={card.title}
                      className="relative z-10 w-full h-full object-contain p-2.5 sm:p-3 img-enhanced group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111318] via-[#111318]/60 to-transparent pointer-events-none z-10"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900/90 text-amber-400 border border-amber-500/40 backdrop-blur-md shadow-md flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        {card.badge}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-emerald-950/85 text-emerald-400 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Verified
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between relative z-20">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#f87171] mb-2 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        {card.sub}
                      </div>

                      <h3
                        className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors tracking-tight leading-snug mb-3"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {card.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-5">
                        {card.desc}
                      </p>

                      {/* Feature Bullet Points */}
                      <ul className="space-y-2 mb-6 border-t border-slate-800/80 pt-4">
                        {card.features.map((feat, fIdx) => (
                          <li key={fIdx} className="text-xs text-slate-200 flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span className="font-medium">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Row */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <Link
                        to="/gallery"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors group/btn"
                      >
                        <span>View in Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>

                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#f87171]/80 px-2.5 py-0.5 rounded-md bg-slate-800/70 border border-slate-700/60">
                        West Bengal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Button linking to Full Gallery */}
          <div className="text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-[0_6px_30px_rgba(245,158,11,0.35)] transition-all active:scale-95 border border-amber-300/60 group"
            >
              <span>Explore Full Operations Gallery (15+ Real Field Photos)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Direct Contact Banner */}
      <section className="py-16 bg-[#1a242f] border-t border-slate-700/60">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-2xl glass-card border border-[#dc2626]/35">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                <span className="luxury-title-gradient">Need To Discuss </span>
                <span className="luxury-gold-shimmer">Security Requirements?</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Contact our Kestopur, Kolkata headquarters for customized proposal & staffing.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 flex items-center gap-2"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>{siteData.contact.displayPhones[0]}</span>
              </a>
              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
