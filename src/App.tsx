import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayConfig } from "./config/birthday";
import { FinalSection } from "./components/FinalSection";
import { FloatingDecor } from "./components/FloatingDecor";
import { GreetingSection } from "./components/GreetingSection";
import { IntroScreen } from "./components/IntroScreen";
import { MemoriesSection } from "./components/MemoriesSection";
import { QualitiesSection } from "./components/QualitiesSection";
import { WishesSection } from "./components/WishesSection";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function assetPath(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicSrc = assetPath(birthdayConfig.musicPath);

  useEffect(() => {
    if (isOpened) {
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
    }
  }, [isOpened]);

  const openLetter = () => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.58;
      audio.play().catch(() => {
        // If the browser blocks the file for any reason, the letter still opens.
      });
    }

    setIsOpened(true);
  };

  return (
    <>
      <FloatingDecor />
      <audio ref={audioRef} src={musicSrc} loop preload="auto" />
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <IntroScreen key="intro" config={birthdayConfig} onOpen={openLetter} />
        ) : (
          <motion.main
            key="letter"
            className="relative z-10 mx-auto min-h-screen w-full max-w-5xl px-4 pb-16 sm:px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <GreetingSection config={birthdayConfig} onNext={() => scrollToSection("qualities")} />
            <QualitiesSection config={birthdayConfig} />
            <MemoriesSection config={birthdayConfig} />
            <WishesSection config={birthdayConfig} />
            <FinalSection config={birthdayConfig} />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
