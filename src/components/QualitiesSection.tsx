import { motion } from "framer-motion";
import type { BirthdayConfig } from "../config/birthday";
import { Section } from "./Section";

type QualitiesSectionProps = {
  config: BirthdayConfig;
};

export function QualitiesSection({ config }: QualitiesSectionProps) {
  return (
    <Section id="qualities" title={config.qualitiesTitle}>
      <div className="grid gap-4 sm:grid-cols-2">
        {config.qualities.map((quality, index) => (
          <motion.article
            className="glass-card min-h-32"
            key={quality}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
          >
            <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
            <p className="mt-5 text-lg leading-7 text-ink/80">{quality}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
