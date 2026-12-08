import { motion } from "framer-motion";
import { fadeUp, lineGrow, stagger, viewportOnce } from "./motion";

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
    >
      <motion.p variants={fadeUp} className="font-mono text-xs uppercase tracking-[0.35em] text-primary-glow">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl font-semibold md:text-5xl">
        {title}
      </motion.h2>
      <motion.div variants={lineGrow} className="mx-auto mt-5 h-px w-40 origin-center bg-gradient-line" />
      {subtitle && (
        <motion.p variants={fadeUp} className="mt-5 text-muted-foreground">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
