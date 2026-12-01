import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import WhatsAppIcon from "../common/WhatsAppIcon";
import { Phone, ShieldCheck } from "lucide-react";
import heroBg from "../../assets/images/hero_bg.jpg";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = siteData.hero.slides;
  const shouldReduceMotion = useReducedMotion();

  // Auto-change image every 2 seconds smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [slides.length]);

  // Sharp, authoritative deceleration curve
  const easeDecel = [0.16, 1, 0.3, 1];

  // 1. Eyebrow Tag: Left-to-right clip-path wipe reveal over 0.5s (0.0s delay)
  const eyebrowVariants = {
    hidden: {
      clipPath: shouldReduceMotion ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : 0.0,
        ease: easeDecel,
      },
    },
  };

  // 2. Main Headline: Masked slide-up inside overflow-hidden wrapper (0.15s delay, 0.7s duration)
  const getHeadlineLineVariants = (delay) => ({
    hidden: {
      y: shouldReduceMotion ? 0 : "100%",
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : delay,
        ease: easeDecel,
      },
    },
  });

  // 3. Subheading Paragraph: Gentle upward drift 16px to 0px (0.35s delay, 0.6s duration)
  const subheadingVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : 16,
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : 0.35,
        ease: easeDecel,
      },
    },
  };

  // 4. Action Buttons: Crisp fade-in with subtle scale settle 0.98 to 1.0 (0.5s delay, 0.5s duration)
  const buttonsVariants = {
    hidden: {
      scale: shouldReduceMotion ? 1 : 0.98,
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : 0.5,
        ease: easeDecel,
      },
    },
  };

  // Card Appearance: Subtle coordinated reveal (0.4s delay, 0.6s duration)
  const cardVariants = {
    hidden: {
      scale: shouldReduceMotion ? 1 : 0.98,
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : 0.4,
        ease: easeDecel,
      },
    },
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
      {/* High-End Architectural Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0c0e12]">
        <img
          src={heroBg}
          alt="Global Security Solution Kolkata Headquarters"
          className="w-full h-full object-cover object-center img-enhanced filter brightness-[0.68] contrast-[1.08] saturate-[0.95]"
        />

        {/* Deep Obsidian & Warm Champagne Atmospheric Scrims */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0b0d11]/95 via-[#111318]/82 to-[#16181f]/65 pointer-events-none"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0d0f13] via-transparent to-[#0c0e12]/75 pointer-events-none"></div>
        <div className="absolute -top-24 left-1/4 w-[560px] h-[360px] bg-amber-500/10 rounded-full blur-[140px] z-10 pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 w-[480px] h-[320px] bg-red-600/8 rounded-full blur-[160px] z-10 pointer-events-none"></div>
        <div className="absolute inset-0 z-10 security-pattern opacity-25 pointer-events-none"></div>
        <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/50 via-red-600/35 to-transparent z-10 pointer-events-none"></div>
      </div>

      <Container className="relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* 1. Eyebrow Tag: Left-to-right clip-path wipe reveal (0.0s delay, 0.5s duration) */}
            <motion.div
              variants={eyebrowVariants}
              initial="hidden"
              animate="visible"
              className="order-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#14161c]/90 border border-amber-400/45 text-amber-300 text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 backdrop-blur-md shadow-[0_0_24px_rgba(245,158,11,0.16)] will-change-[clip-path,opacity]"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.85)]"></span>
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{siteData.hero.badge}</span>
            </motion.div>

            {/* 2. Main Headline: Masked slide-up animation inside overflow-hidden wrappers (0.15s delay, 0.7s duration) */}
            <h1
              className="order-2 text-3xl sm:text-5xl lg:text-6xl xl:text-6xl font-black leading-[1.12] tracking-tight mb-4 sm:mb-5 select-none"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <div className="overflow-hidden py-0.5">
                <motion.span
                  variants={getHeadlineLineVariants(0.15)}
                  initial="hidden"
                  animate="visible"
                  className="luxury-title-gradient inline-block"
                >
                  ELITE SECURITY &amp;
                </motion.span>
              </div>
              <div className="overflow-hidden py-0.5">
                <motion.span
                  variants={getHeadlineLineVariants(0.22)}
                  initial="hidden"
                  animate="visible"
                  className="luxury-title-gradient inline-block"
                >
                  PROTECTION IN
                </motion.span>
              </div>
              <div className="overflow-hidden py-0.5">
                <motion.span
                  variants={getHeadlineLineVariants(0.29)}
                  initial="hidden"
                  animate="visible"
                  className="luxury-gold-shimmer inline-block"
                >
                  KOLKATA
                </motion.span>
              </div>
            </h1>

            {/* 3. Mobile Image Card (With Animated Luxury Border) */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="order-3 lg:hidden w-full max-w-lg my-5 sm:my-7 text-left will-change-transform"
            >
              <div className="glass-card hero-luxury-card p-3.5 sm:p-4 rounded-3xl border border-amber-400/45 shadow-2xl overflow-hidden bg-[#111318]/90 backdrop-blur-md">
                <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover img-enhanced transition-opacity duration-700 brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="text-sm font-bold text-white drop-shadow-md">
                      {slides[currentSlide].title}
                    </div>
                    <div className="text-xs text-slate-200 line-clamp-1 mt-0.5 drop-shadow">
                      {slides[currentSlide].subtitle}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 4. Subheading Paragraph: Gentle upward drift 16px to 0px (0.35s delay, 0.6s duration) */}
            <motion.p
              variants={subheadingVariants}
              initial="hidden"
              animate="visible"
              className="order-4 text-sm sm:text-base md:text-lg text-slate-100 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] will-change-transform"
            >
              {siteData.hero.description}
            </motion.p>

            {/* 5. Action Buttons: Scale settle 0.98 to 1.0 (0.5s delay, 0.5s duration) */}
            <motion.div
              variants={buttonsVariants}
              initial="hidden"
              animate="visible"
              className="order-5 flex flex-wrap items-center justify-center lg:justify-start gap-4 will-change-transform"
            >
              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-[0_4px_25px_rgba(0,0,0,0.4)] transition-all active:scale-95 border border-amber-300/60"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>CALL: {siteData.contact.displayPhones[0]}</span>
              </a>

              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm md:text-base font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_4px_25px_rgba(0,0,0,0.4)] transition-all active:scale-95 border border-emerald-400/40"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Inquiry</span>
              </a>
            </motion.div>
          </div>

          {/* Desktop Right Column: Image Card with Animated Luxury Border Glow */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-6">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="glass-card hero-luxury-card p-5 rounded-3xl border border-amber-400/45 shadow-2xl overflow-hidden bg-[#111318]/88 backdrop-blur-xl will-change-transform"
            >
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden shadow-inner bg-slate-950">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-cover img-enhanced transition-opacity duration-700 brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-lg font-bold text-white drop-shadow-md">
                    {slides[currentSlide].title}
                  </div>
                  <div className="text-sm text-slate-200 line-clamp-2 mt-1 drop-shadow">
                    {slides[currentSlide].subtitle}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
