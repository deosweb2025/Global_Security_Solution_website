import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Container from "./Container";
import { ChevronRight, ShieldCheck } from "lucide-react";
import headerBg from "../../assets/images/header_bg.jpg";

export default function PageHeader({
  badge = "Global Security Solution",
  title,
  subtitle,
  breadcrumb = [],
  bgImage = headerBg,
}) {
  const shouldReduceMotion = useReducedMotion();
  const easeDecel = [0.16, 1, 0.3, 1];

  // 1. Eyebrow Tag: Left-to-right clip-path wipe reveal (0.0s delay, 0.5s duration)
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
  const headlineVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : "100%",
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : 0.15,
        ease: easeDecel,
      },
    },
  };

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

  const renderTitle = () => {
    if (typeof title !== "string") return title;
    const words = title.trim().split(" ");
    if (words.length <= 1) {
      return <span className="luxury-gold-shimmer">{title}</span>;
    }
    const splitCount = words.length > 4 ? 2 : 1;
    const mainWords = words.slice(0, words.length - splitCount).join(" ");
    const goldWords = words.slice(words.length - splitCount).join(" ");
    return (
      <>
        <span className="luxury-title-gradient">{mainWords} </span>
        <span className="luxury-gold-shimmer">{goldWords}</span>
      </>
    );
  };

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden border-b border-[#dc2626]/25">
      {/* Photographic Header Background Image - Enhanced Visibility */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt=""
          role="presentation"
          className="w-full h-full object-cover object-center scale-105 filter brightness-100 contrast-[1.05] saturate-[1.05]"
        />
        {/* Balanced Steel Slate-Teal Gradient Overlay - lighter so the architectural photo is clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b2631]/50 via-[#12141a]/40 to-[#202b36]/75 pointer-events-none"></div>
        {/* Subtle security grid overlay */}
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>
      </div>

      {/* Dynamic ambient lights matching screenshot palette */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#dc2626]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 z-0"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 z-0"></div>

      <Container className="relative z-10 text-center">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-[#dc2626]/30 text-xs text-slate-300 mb-6 backdrop-blur-md shadow-md"
        >
          <Link to="/" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            Home
          </Link>
          {breadcrumb.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-amber-400 transition-colors">
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-amber-400 font-medium">{crumb.name}</span>
              )}
            </span>
          ))}
        </motion.nav>

        {/* 1. Eyebrow Tag: Left-to-right clip-path wipe reveal (0.0s delay, 0.5s duration) */}
        {badge && (
          <div className="flex justify-center mb-3">
            <motion.span
              variants={eyebrowVariants}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#f87171] bg-slate-900/70 border border-[#dc2626]/35 px-4 py-1.2 rounded-full backdrop-blur-md shadow-sm will-change-[clip-path,opacity]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              {badge}
            </motion.span>
          </div>
        )}

        {/* 2. Main Headline: Masked slide-up animation inside overflow-hidden wrapper (0.15s delay, 0.7s duration) */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          <div className="overflow-hidden py-1">
            <motion.span
              variants={headlineVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              {renderTitle()}
            </motion.span>
          </div>
        </h1>

        {/* 3. Subheading Paragraph: Gentle upward drift 16px to 0px (0.35s delay, 0.6s duration) */}
        {subtitle && (
          <motion.p
            variants={subheadingVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-100 font-normal leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] will-change-transform"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
