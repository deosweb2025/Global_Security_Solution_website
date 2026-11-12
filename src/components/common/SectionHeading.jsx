import { motion, useReducedMotion } from "framer-motion";

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
  light = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const easeDecel = [0.16, 1, 0.3, 1];

  const alignClass =
    align === "center"
      ? "text-center items-center"
      : align === "right"
      ? "text-right items-end"
      : "text-left items-start";

  const renderTitle = () => {
    if (typeof title !== "string") return title;
    if (light) return title;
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
    <div className={`flex flex-col mb-12 sm:mb-16 relative z-10 ${alignClass} ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/35 text-amber-400 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.15)]">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.18] relative z-10 ${
          light ? "text-slate-900" : ""
        }`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {renderTitle()}
      </h2>

      {/* Decorative Golden Diamond Underline Divider with Crisp Appear Animation */}
      <motion.div
        className="flex items-center gap-2.5 mt-4 mb-4"
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {/* Left Outward Expanding Line (draws from right to left from center diamond) */}
        <motion.div
          className="w-12 sm:w-16 h-[2px] bg-gradient-to-r from-transparent to-amber-400/80 origin-right"
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.12,
                ease: easeDecel,
              },
            },
          }}
        />

        {/* Center Golden Diamond (scales up crisply with golden flash) */}
        <motion.div
          className="w-2.5 h-2.5 rotate-45 border border-amber-400 bg-gradient-to-br from-amber-400 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.6)]"
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : 0.04,
                ease: easeDecel,
              },
            },
          }}
        />

        {/* Right Outward Expanding Line (draws from left to right from center diamond) */}
        <motion.div
          className="w-12 sm:w-16 h-[2px] bg-gradient-to-l from-transparent to-amber-400/80 origin-left"
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.12,
                ease: easeDecel,
              },
            },
          }}
        />
      </motion.div>

      {subtitle && (
        <p
          className={`max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed font-light relative z-10 ${
            light ? "text-slate-600" : "text-slate-300"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

