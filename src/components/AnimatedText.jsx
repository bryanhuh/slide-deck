import { motion } from "motion/react";

const EASE = [0.25, 0.1, 0.25, 1];

export function SlideUpLine({ children, delay = 0, duration = 0.7 }) {
  return (
    <span className="overflow-hidden inline-block">
      <motion.span
        className="inline-block"
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function WordByWordReveal({
  text,
  baseDelay = 0,
  stagger = 0.035,
  duration = 0.55,
  className = "",
  style = {},
}) {
  const words = text.split(" ");
  return (
    <p className={className} style={style}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block mr-[0.27em]">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{
              duration,
              delay: baseDelay + i * stagger,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </p>
  );
}

export function BlurReveal({ children, delay = 0, duration = 0.9 }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(8px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
