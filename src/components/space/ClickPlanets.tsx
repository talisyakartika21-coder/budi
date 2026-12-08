import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EMOJIS = ["🪐", "🌍", "🌕", "🌑", "🌖", "🛸", "✨"];

type Burst = { id: number; x: number; y: number; emoji: string; dx: number; dy: number; rotate: number; size: number };

/** Tidak ada planet secara default; tiap klik/tap memunculkan emoji acak yang melayang lalu hilang. */
export function ClickPlanets() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const id = ++idRef.current;
      const burst: Burst = {
        id,
        x: e.clientX + (Math.random() * 24 - 12),
        y: e.clientY + (Math.random() * 24 - 12),
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)] ?? "🪐",
        dx: Math.random() * 120 - 60,
        dy: -(Math.random() * 90 + 60),
        rotate: Math.random() * 120 - 60,
        size: Math.random() * 14 + 26,
      };
      setBursts((prev) => [...prev.slice(-14), burst]);
      window.setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== id)), 1600);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            className="absolute select-none drop-shadow-[0_0_14px_var(--primary)]"
            style={{ left: b.x, top: b.y, fontSize: b.size, translateX: "-50%", translateY: "-50%" }}
            initial={{ opacity: 0, scale: 0.2, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.2, 1.15, 1, 0.6],
              x: b.dx,
              y: b.dy,
              rotate: b.rotate,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], times: [0, 0.2, 0.7, 1] }}
          >
            {b.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
