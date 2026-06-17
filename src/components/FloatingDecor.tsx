import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 23) % 84)}%`,
  delay: (index % 7) * 0.6,
  duration: 7 + (index % 5),
  size: 3 + (index % 3),
}));

const floatingSymbols = ["♡", "✿", "✉", "❀", "🎁", "♡", "✉", "✦", "❀", "♡", "✿", "🎁"];

const fallingItems = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  symbol: floatingSymbols[index % floatingSymbols.length],
  left: `${3 + ((index * 17) % 94)}%`,
  delay: (index % 11) * 0.85,
  duration: 13 + (index % 8) * 1.2,
  drift: index % 2 === 0 ? 26 + (index % 5) * 9 : -24 - (index % 4) * 10,
  size: 15 + (index % 5) * 3,
  opacity: 0.18 + (index % 4) * 0.05,
}));

export function FloatingDecor() {
  return (
    <div className="ambient-decor">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(248,206,217,0.54),transparent_33%),radial-gradient(circle_at_82%_8%,rgba(189,177,238,0.38),transparent_30%),radial-gradient(circle_at_64%_84%,rgba(216,180,109,0.26),transparent_34%),linear-gradient(135deg,#fff8ef_0%,#fffdf9_42%,#f6eef7_100%)]" />
      <div className="absolute inset-0 paper-grain opacity-55" />
      {fallingItems.map((item) => (
        <motion.span
          key={item.id}
          className="floating-symbol"
          style={{
            left: item.left,
            fontSize: item.size,
            opacity: item.opacity,
          }}
          initial={{ y: "-16vh", x: 0, rotate: -18, scale: 0.92 }}
          animate={{
            y: "116vh",
            x: [0, item.drift, item.drift * -0.35, item.drift * 0.65],
            rotate: [-18, 14, -10, 22],
            scale: [0.88, 1.05, 0.94, 1],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.symbol}
        </motion.span>
      ))}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute top-[105%] rounded-full bg-white/80 shadow-[0_0_16px_rgba(255,255,255,0.95)]"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ y: ["0vh", "-118vh"], opacity: [0, 0.8, 0], scale: [0.8, 1.2, 0.7] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
