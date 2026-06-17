import { motion } from "framer-motion";
import type { BirthdayConfig } from "../config/birthday";
import { Section } from "./Section";

type MemoriesSectionProps = {
  config: BirthdayConfig;
};

export function MemoriesSection({ config }: MemoriesSectionProps) {
  return (
    <Section id="memories" title={config.memoriesTitle}>
      <div className="space-y-4">
        {config.memories.map((memory, index) => (
          <motion.article
            className="memory-card"
            key={memory.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -22 : 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.58, delay: index * 0.06 }}
          >
            <p className="font-serif text-2xl leading-7 text-ink">{memory.title}</p>
            <p className="mt-3 text-base leading-7 text-ink/70">{memory.text}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
