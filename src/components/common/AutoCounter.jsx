import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

export default function AutoCounter({
  value,
  duration = 2,
  className = "",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(0);

  // Parse numeric target, prefix, and suffix
  // e.g. "24/7" -> target 24, suffix "/7"
  // "100%" -> target 100, suffix "%"
  // "15+" -> target 15, suffix "+"
  // "100s" -> target 100, suffix "s"
  const match = String(value).match(/^([^0-9]*)([0-9]+)(.*)$/);
  const prefix = match ? match[1] : "";
  const targetNumber = match ? parseInt(match[2], 10) : 0;
  const suffix = match ? match[3] : String(value);

  useEffect(() => {
    if (!isInView || !targetNumber) return;

    let startTime = null;
    let animationFrameId;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Ease out quartic curve for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOut * targetNumber);

      setDisplayValue(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      } else {
        setDisplayValue(targetNumber);
      }
    };

    animationFrameId = requestAnimationFrame(animateCount);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isInView, targetNumber, duration]);

  if (!match) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {isInView ? displayValue : 0}
      {suffix}
    </span>
  );
}

