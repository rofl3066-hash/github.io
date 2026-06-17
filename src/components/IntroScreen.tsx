import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { BirthdayConfig } from "../config/birthday";

type IntroScreenProps = {
  config: BirthdayConfig;
  onOpen: () => void;
};

export function IntroScreen({ config, onOpen }: IntroScreenProps) {
  const [isOpening, setIsOpening] = useState(false);

  const openLetter = () => {
    setIsOpening(true);
    window.setTimeout(onOpen, 880);
  };

  return (
    <div className="intro-screen">
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            className="intro-card"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="envelope-visual"
              animate={{ y: [0, -7, 0], rotate: [0, -1.4, 0.8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <div className="envelope-back" />
              <div className="envelope-note" />
              <div className="envelope-front" />
              <div className="envelope-flap" />
              <span className="envelope-seal">19</span>
            </motion.div>

            <div className="relative z-10 mt-8 text-center">
              <p className="eyebrow">{config.date}</p>
              <h1 className="mx-auto max-w-[13ch] font-serif text-[2.65rem] leading-[0.98] text-ink sm:text-6xl">
                {config.introTitle}
              </h1>
              <p className="mx-auto mt-5 max-w-xs text-base leading-7 text-ink/70">
                {config.introSubtitle}
              </p>
              <motion.button
                className="primary-button mt-8"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={openLetter}
              >
                {config.openButton}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpening && (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          {Array.from({ length: 26 }, (_, index) => (
            <motion.span
              key={index}
              className="spark"
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{
                x: Math.cos(index) * (70 + (index % 5) * 18),
                y: Math.sin(index * 1.8) * (88 + (index % 4) * 15),
                opacity: [0, 1, 0],
                scale: [0, 1, 0.3],
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
