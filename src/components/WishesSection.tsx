import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { BirthdayConfig } from "../config/birthday";
import { Section } from "./Section";

type WishesSectionProps = {
  config: BirthdayConfig;
};

export function WishesSection({ config }: WishesSectionProps) {
  const [phrase, setPhrase] = useState(config.cutePhrases[0] ?? "");

  const showPhrase = () => {
    if (config.cutePhrases.length === 0) {
      return;
    }

    const nextIndex = Math.floor(Math.random() * config.cutePhrases.length);
    setPhrase(config.cutePhrases[nextIndex]);
  };

  return (
    <Section id="wishes" title={config.wishesTitle}>
      <div className="space-y-3">
        {config.wishes.map((wish, index) => (
          <motion.div
            className="wish-line"
            key={wish}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            {wish}
          </motion.div>
        ))}
      </div>

      {config.cutePhrases.length > 0 && (
        <div className="mt-9 text-center">
          <motion.button
            className="secondary-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={showPhrase}
          >
            {config.cuteButton}
          </motion.button>
          <AnimatePresence mode="wait">
            <motion.p
              className="mx-auto mt-5 max-w-sm rounded-[28px] border border-white/70 bg-white/60 px-5 py-4 text-base leading-7 text-ink/80 shadow-soft backdrop-blur"
              key={phrase}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.35 }}
            >
              {phrase}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </Section>
  );
}
