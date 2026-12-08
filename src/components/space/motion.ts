import type { Variants } from "framer-motion";

export const viewportOnce = { once: true, amount: "some" } as const;

export const stagger = (staggerChildren = 0.12, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const orbitReveal: Variants = {
  hidden: { opacity: 0, scale: 0.85, rotate: -8 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export const lineGrow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};
