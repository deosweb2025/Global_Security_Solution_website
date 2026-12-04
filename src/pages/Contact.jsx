import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import { siteData } from "../data/siteData";
import WhatsAppIcon from "../components/common/WhatsAppIcon";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  Car,
  ExternalLink,
  Navigation,
  User,
  Sparkles,
  Lock,
  Zap,
  ArrowRight,
} from "lucide-react";
import headerContact from "../assets/images/header_contact.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Security Guard (Male/Female)",
    location: "Kolkata",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `*New Security Inquiry - Global Security Solution*%0A%0A*Name:* ${encodeURIComponent(
      formData.name
    )}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Email:* ${encodeURIComponent(
      formData.email || "Not provided"
    )}%0A*Service Required:* ${encodeURIComponent(
      formData.service
    )}%0A*Site Location:* ${encodeURIComponent(
      formData.location
    )}%0A*Requirement Details:* ${encodeURIComponent(formData.message || "Please provide quotation.")}`;

    const waUrl = `https://wa.me/919477514008?text=${text}`;
    const newTab = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!newTab || newTab.closed || typeof newTab.closed === "undefined") {
      window.location.href = waUrl;
    }
    setSubmitted(true);
  };

  return (
    <main>
      <PageHeader
        badge="24/7 Dispatch & Headquarters"
        title={
          <>
            <span className="luxury-title-gradient">Contact &amp; </span>
            <span className="luxury-gold-shimmer">Kolkata Command Center</span>
          </>
        }
        subtitle="Connect with our Kestopur, Kolkata headquarters for guard deployments, facility support, or customized security estimates across West Bengal."
        breadcrumb={[{ name: "Contact & Location" }]}
        bgImage={headerContact}
      />

      {/* Contact Form & Direct Channels Section - Ultra-Luxury Redesign */}
      <section className="py-20 sm:py-28 relative bg-gradient-to-b from-[#14171d] via-[#1f2d3a] to-[#151f28] border-b border-[#dc2626]/25 overflow-hidden">
        {/* Ambient atmospheric luxury glows & tactical grid */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/45 via-amber-400/55 to-transparent pointer-events-none"></div>
        <div className="absolute top-12 -left-40 w-[600px] h-[600px] bg-[#dc2626]/12 rounded-full blur-[160px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-16 -right-40 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

        <Container className="relative z-10">
          {/* Executive Trust Badging Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-300 font-medium mb-12 sm:mb-16 -mt-2">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-[#dc2626]/35 backdrop-blur-md shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              24/7 Active Field Dispatch
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-400/35 backdrop-blur-md shadow-md text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              15-Minute WhatsApp Estimate
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-[#dc2626]/35 backdrop-blur-md shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f87171]" />
              Government Compliant &amp; Police Verified
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-24">
            {/* Left Contact Information - Executive Command Terminal */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-b from-[#14171d]/95 via-[#101217]/90 to-[#0e161f]/95 border border-[#dc2626]/35 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
                {/* Subtle top inner glow */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#dc2626]/20 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/15 text-amber-400 border border-amber-400/30 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Direct Office Desk
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-black mb-2.5 text-white"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    <span className="luxury-title-gradient">Direct Office </span>
                    <span className="luxury-gold-shimmer">Channels</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mb-7 leading-relaxed font-light">
                    Directly reach our command and mobilization officers 24/7 for prompt security deployments and quotations.
                  </p>

                  <div className="space-y-4">
                    {/* Official Phone Lines */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-700/70 hover:border-amber-400/40 transition-all duration-300 group shadow-md flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.15)] group-hover:scale-105 transition-transform">
                        <Phone className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                            Official Phone Lines
                          </span>
                          <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/30">
                            Active
                          </span>
                        </div>
                        <a
                          href={`tel:${siteData.contact.primaryPhone}`}
                          className="text-amber-400 hover:text-amber-300 font-black text-sm sm:text-base block tracking-tight transition-colors"
                        >
                          {siteData.contact.displayPhones[0]}
                          <span className="text-xs font-normal text-slate-300 ml-2">(Main Helpline)</span>
                        </a>
                        <a
                          href={`tel:${siteData.contact.secondaryPhone}`}
                          className="text-amber-400 hover:text-amber-300 font-black text-sm sm:text-base block tracking-tight transition-colors mt-1"
                        >
                          {siteData.contact.displayPhones[1]}
                          <span className="text-xs font-normal text-slate-300 ml-2">(Main Helpline)</span>
                        </a>
                      </div>
                    </div>

                    {/* WhatsApp Instant Support */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-700/70 hover:border-emerald-400/40 transition-all duration-300 group shadow-md flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:scale-105 transition-transform">
                        <WhatsAppIcon className="w-5 h-5 text-emerald-400 fill-current" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                            WhatsApp Support
                          </span>
                          <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/30">
                            Fastest
                          </span>
                        </div>
                        <a
                          href={siteData.contact.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:text-emerald-300 font-bold text-sm sm:text-base flex items-center gap-1.5 transition-colors"
                        >
                          <span>+91 94775 14008</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <span className="text-[11px] text-slate-300 block font-light mt-0.5">
                          Instant staffing quotation &amp; contract details via chat
                        </span>
                      </div>
                    </div>

                    {/* Official Email */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-700/70 hover:border-[#dc2626]/40 transition-all duration-300 group shadow-md flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#dc2626]/20 to-[#dc2626]/10 border border-[#dc2626]/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(110,160,172,0.15)] group-hover:scale-105 transition-transform">
                        <Mail className="w-5 h-5 text-[#f87171]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block mb-1">
                          Official Email
                        </span>
                        <a
                          href={`mailto:${siteData.contact.email}`}
                          className="text-slate-200 hover:text-amber-400 text-xs sm:text-sm font-semibold transition-colors break-all block"
                        >
                          {siteData.contact.email}
                        </a>
                        <span className="text-[11px] text-slate-400 block font-light mt-0.5">
                          Corporate proposals, tenders &amp; official queries
                        </span>
                      </div>
                    </div>

                    {/* Kolkata Headquarters Address */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-700/70 hover:border-amber-400/40 transition-all duration-300 group shadow-md flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.15)] group-hover:scale-105 transition-transform">
                        <MapPin className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block mb-1">
                          Kolkata Headquarters
                        </span>
                        <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-light">
                          {siteData.location.address}
                        </p>
                        <span className="text-[11px] text-[#f87171] block font-medium mt-1">
                          Near VIP Road • Minutes from Salt Lake Sector V
                        </span>
                      </div>
                    </div>

                    {/* Operational Hours */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-700/70 hover:border-[#dc2626]/40 transition-all duration-300 group shadow-md flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#dc2626]/20 to-[#dc2626]/10 border border-[#dc2626]/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(110,160,172,0.15)] group-hover:scale-105 transition-transform">
                        <Clock className="w-5 h-5 text-[#f87171]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block mb-1">
                          Operational Deployment Hours
                        </span>
                        <p className="text-xs sm:text-[13px] text-slate-300 font-light">
                          {siteData.location.workingHours}
                        </p>
                        <span className="text-[11px] text-emerald-400 block font-medium mt-0.5">
                          Round-the-clock emergency support &amp; patrol visits
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rapid Deployment Guarantee Pill */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#14171d] via-[#1a2530] to-[#111318] border border-amber-400/40 flex items-center gap-4 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <ShieldCheck className="w-6 h-6 text-amber-400" />
                </div>
                <div className="text-xs">
                  <div
                    className="font-black text-white uppercase tracking-wider text-sm mb-0.5"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    24 to 48 Hour Fast Deployment
                  </div>
                  <div className="text-slate-300 font-light leading-snug">
                    Rapid staffing mobilization across Kolkata, Salt Lake, New Town &amp; Greater West Bengal.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Form - Executive Quote Engine */}
            <div className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-gradient-to-b from-[#14171d]/95 via-[#101217]/90 to-[#0e161f]/95 border border-[#dc2626]/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl relative overflow-hidden">
              {/* Subtle top gold ambient glow */}
              <div className="absolute -top-20 right-10 w-64 h-32 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#dc2626]/15 text-[#f87171] border border-[#dc2626]/35 mb-4">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Instant Security Estimation
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-black mb-2.5 text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <span className="luxury-title-gradient">Request a Security </span>
                  <span className="luxury-gold-shimmer">Assessment &amp; Quote</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mb-8 leading-relaxed font-light">
                  Submit your site security requirements below. Our dispatch team will calculate required guard staffing and forward an itemized proposal directly to your WhatsApp.
                </p>

                {submitted && (
                  <div className="p-4 mb-6 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs sm:text-sm flex items-center gap-3.5 shadow-lg">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                    <span>
                      Thank you! Your inquiry was forwarded to our WhatsApp operations team. We will confirm staffing details with you shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-amber-400" />
                        <span>Your Full Name</span>
                        <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sen"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 focus:outline-none text-white text-sm transition-all shadow-inner placeholder-slate-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Mobile / WhatsApp Number</span>
                        <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 focus:outline-none text-white text-sm transition-all shadow-inner placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#f87171]" />
                        <span>Email Address</span>
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. info@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-[#dc2626] focus:ring-1 focus:ring-[#dc2626]/40 focus:outline-none text-white text-sm transition-all shadow-inner placeholder-slate-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        <span>Service Category</span>
                        <span className="text-amber-400">*</span>
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 focus:outline-none text-white text-sm transition-all shadow-inner cursor-pointer"
                      >
                        <option value="Security Guard (Male/Female)">Security Guard (Male/Female)</option>
                        <option value="Arms Guard (Armed Security)">Arms Guard (Armed Security)</option>
                        <option value="Bouncers & VIP Bodyguards">Bouncers &amp; VIP Bodyguards</option>
                        <option value="Hospital Ward Boy & Attendant">Hospital Ward Boy &amp; Attendant</option>
                        <option value="House Keeping & Cleaning">House Keeping &amp; Cleaning</option>
                        <option value="Service Boy & KST Personnel">Service Boy &amp; KST Personnel</option>
                        <option value="Factory / Go-Down Warehouse Security">Factory / Go-Down Warehouse Security</option>
                        <option value="Residential Society / Housing Guarding">Residential Society / Housing Guarding</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#f87171]" />
                      <span>Site Location / Area in Bengal</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Salt Lake Sector V, New Town, Kestopur, Howrah, Barasat"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-[#dc2626] focus:ring-1 focus:ring-[#dc2626]/40 focus:outline-none text-white text-sm transition-all shadow-inner placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Shift &amp; Requirement Specifications</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify number of personnel needed, shifts (8hr / 12hr day-night), start timeline, or any special protocols..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a0c10]/90 border border-slate-700/80 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 focus:outline-none text-white text-sm transition-all shadow-inner placeholder-slate-500"
                    ></textarea>
                  </div>

                  {/* High-Impact 24K Gold Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl font-black text-sm uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center gap-2.5 cursor-pointer active:scale-[0.99] border border-amber-300/80"
                  >
                    <Send className="w-4 h-4 fill-current" />
                    <span>Send Inquiry &amp; Receive Instant Quote On WhatsApp</span>
                  </button>

                  {/* Trust Footer Badges */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 border-t border-slate-800/80">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-amber-400" />
                      100% Confidential
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap className="w-3 h-3 text-[#f87171]" />
                      &lt; 15 Min WhatsApp Response
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      Zero-Obligation Estimate
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Integrated Location & Map Section */}
          <div className="pt-12 border-t border-slate-700/60">
            <SectionHeading
              badge="Office Location & Directions"
              title={
                <>
                  <span className="luxury-title-gradient">Centrally Located in </span>
                  <span className="luxury-gold-shimmer">Kestopur, Kolkata</span>
                </>
              }
              subtitle="BD 152, Rabindra Pally, Kamal Park, Kestopur, Kolkata 700101 — minutes from VIP Road and Salt Lake Sector V."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
              <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-[#dc2626]/45 shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative min-h-[420px] bg-slate-900 group">
                <iframe
                  title="Global Security Solution Kolkata Map"
                  src={siteData.location.mapEmbedUrl}
                  className="w-full h-full min-h-[420px] border-0 filter contrast-[1.05] brightness-[0.95]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                {/* Top-Left: Kestopur Headquarters Badge */}
                <div className="absolute top-4 left-4 p-3.5 rounded-xl bg-slate-900/95 border border-amber-500/40 backdrop-blur-md shadow-xl pointer-events-none">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    Kestopur Headquarters
                  </div>
                  <div className="text-[11px] text-slate-300">BD 152, Rabindra Pally, Kamal Park</div>
                </div>

                {/* Top-Right: Direct Google Maps Link Button */}
                <a
                  href={siteData.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-xl transition-all border border-amber-300/60 active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="p-5 rounded-2xl glass-card border border-[#dc2626]/30">
                  <div className="flex items-center gap-2.5 text-amber-400 font-bold text-sm mb-2">
                    <Car className="w-5 h-5 text-amber-400" />
                    Easy Transit Access
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Centrally positioned near VIP Road corridor for instant mobilization to Salt Lake IT parks, New Town commercial hubs, and Netaji Subhash Chandra Bose International Airport.
                  </p>
                  <a
                    href={siteData.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider"
                  >
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-5 rounded-2xl glass-card border border-[#dc2626]/30">
                  <div className="flex items-center gap-2.5 text-[#f87171] font-bold text-sm mb-2">
                    <MapPin className="w-5 h-5 text-[#f87171]" />
                    Regional Service Zones
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5">
                    {siteData.location.serviceAreas.slice(0, 4).map((area, aIdx) => (
                      <li key={aIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="pt-8 border-t border-slate-700/60">
            <SectionHeading
              badge="Clarifications"
              title="Frequently Asked Questions"
              subtitle="Quick answers regarding guard verification, deployment times, and pricing models."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {siteData.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl glass-card border border-slate-700/60 hover:border-[#dc2626]/40 transition-all"
                >
                  <h4 className="text-sm sm:text-base font-bold text-white mb-2">
                    {item.question}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
