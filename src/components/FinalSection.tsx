import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { BirthdayConfig } from "../config/birthday";
import { Section } from "./Section";

type FinalSectionProps = {
  config: BirthdayConfig;
};

const burstItems = Array.from({ length: 74 }, (_, index) => ({
  id: index,
  symbol: index % 9 === 0 ? "♡" : index % 7 === 0 ? "✦" : "",
  color:
    index % 5 === 0
      ? "#f7b98e"
      : index % 5 === 1
        ? "#f8ced9"
        : index % 5 === 2
          ? "#bdb1ee"
          : index % 5 === 3
            ? "#d8b46d"
            : "#ffffff",
  angle: (index / 74) * Math.PI * 2,
  distance: 120 + (index % 8) * 27,
  delay: (index % 6) * 0.035,
}));

const fallingConfetti = Array.from({ length: 52 }, (_, index) => ({
  id: index,
  symbol: index % 13 === 0 ? "♡" : index % 17 === 0 ? "✦" : "",
  left: `${2 + ((index * 19) % 96)}%`,
  delay: (index % 13) * 0.16,
  duration: 5.8 + (index % 7) * 0.45,
  drift: index % 2 === 0 ? 34 + (index % 5) * 10 : -30 - (index % 4) * 12,
  color:
    index % 5 === 0
      ? "#f7b98e"
      : index % 5 === 1
        ? "#f8ced9"
        : index % 5 === 2
          ? "#bdb1ee"
          : index % 5 === 3
            ? "#d8b46d"
            : "#ffffff",
}));

export function FinalSection({ config }: FinalSectionProps) {
  const [hasCelebrated, setHasCelebrated] = useState(false);

  return (
    <Section id="final" className="min-h-[88svh] justify-center">
      <div className="final-stage">
        <motion.div
          className="final-glow"
          animate={{ opacity: [0.55, 0.9, 0.55], scale: [0.96, 1.06, 0.96] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10">
          <p className="eyebrow">{config.name}</p>
          <p className="font-serif text-[2.55rem] leading-[1.04] text-ink sm:text-6xl">
            {config.finalText}
          </p>
          <AnimatePresence mode="wait">
            {!hasCelebrated ? (
              <motion.button
                className="primary-button mt-9"
                key="final-button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                onClick={() => setHasCelebrated(true)}
              >
                {config.finalButton}
              </motion.button>
            ) : (
              <motion.p
                className="final-hug-message"
                key="hug-message"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Крепко обнимаю
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          {hasCelebrated &&
            burstItems.map((item) => (
              <motion.span
                className={item.symbol ? "final-symbol-burst" : "confetti-piece"}
                key={`burst-${item.id}`}
                style={{ backgroundColor: item.symbol ? "transparent" : item.color, color: item.color }}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: Math.cos(item.angle) * item.distance,
                  y: [0, Math.sin(item.angle) * item.distance, Math.sin(item.angle) * item.distance + 180],
                  scale: [0.2, 1.18, 1, 0.72],
                  rotate: [0, item.id * 17, item.id * 34],
                }}
                transition={{ duration: 1.9, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
              >
                {item.symbol}
              </motion.span>
            ))}
          {hasCelebrated &&
            fallingConfetti.map((item) => (
              <motion.span
                className={item.symbol ? "final-symbol-rain" : "confetti-rain"}
                key={`rain-${item.id}`}
                style={{
                  left: item.left,
                  backgroundColor: item.symbol ? "transparent" : item.color,
                  color: item.color,
                }}
                initial={{ opacity: 0, y: "-14vh", x: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0.9, 0],
                  y: "112vh",
                  x: [0, item.drift, item.drift * -0.35, item.drift * 0.75],
                  rotate: [0, item.id * 31, item.id * 53],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  ease: "easeOut",
                }}
              >
                {item.symbol}
              </motion.span>
            ))}
          {hasCelebrated && (
            <motion.div
              key="halo"
              className="celebration-halo"
              initial={{ opacity: 0, scale: 0.15 }}
              animate={{ opacity: [0, 0.8, 0], scale: [0.15, 1.35, 1.85] }}
              transition={{ duration: 1.45, ease: "easeOut" }}
            />
          )}
        </div>
      </div>
    </Section>
  );
}
