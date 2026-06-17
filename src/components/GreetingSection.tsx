import { motion } from "framer-motion";
import type { BirthdayConfig } from "../config/birthday";
import { Section } from "./Section";

type GreetingSectionProps = {
  config: BirthdayConfig;
  onNext: () => void;
};

export function GreetingSection({ config, onNext }: GreetingSectionProps) {
  return (
    <Section id="greeting" className="min-h-[92svh] justify-center pt-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">{config.date}</p>
        <h1 className="font-serif text-[3rem] leading-[0.96] text-ink sm:text-6xl">
          {config.greetingTitle}
        </h1>
        <p className="mx-auto mt-7 max-w-md text-lg leading-8 text-ink/70">{config.greetingText}</p>
        <motion.button
          className="primary-button mt-9"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
        >
          {config.nextButton}
        </motion.button>
      </div>
    </Section>
  );
}
