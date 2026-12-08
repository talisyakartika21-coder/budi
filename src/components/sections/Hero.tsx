import { motion } from "framer-motion";
import { ArrowDown, MapPin, Rocket, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Typewriter } from "@/components/space/Typewriter";
import { profile } from "@/data/profile";

const letter = {
  hidden: { opacity: 0, y: 60, rotateX: -80 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.3 + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center px-5 pt-24 pb-16">
      {/* Orbit ring dekoratif */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(90vw,640px)] w-[min(90vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.2 }, rotate: { duration: 80, repeat: Infinity, ease: "linear" } }}
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-primary-glow glow-strong" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(65vw,440px)] w-[min(65vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: "some" }}
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-glow opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <MapPin className="h-3.5 w-3.5" /> Bekasi, Indonesia
        </motion.div>

        <h1 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight [perspective:800px] sm:text-7xl md:text-8xl">
          {profile.name.split(" ").map((word, wi) => (
            <span key={word} className="inline-block whitespace-nowrap">
              {word.split("").map((ch, ci) => (
                <motion.span
                  key={ci}
                  custom={wi * 5 + ci}
                  variants={letter}
                  className={`inline-block ${wi === 1 ? "text-gradient text-glow" : ""}`}
                >
                  {ch}
                </motion.span>
              ))}
              {wi === 0 && <span className="inline-block w-[0.3em]" />}
            </span>
          ))}
        </h1>

        <motion.p
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 1, duration: 0.6 } } }}
          className="mt-6 h-8 font-mono text-base text-primary-glow sm:text-xl"
        >
          <Typewriter words={profile.roles} />
        </motion.p>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 1.15, duration: 0.7 } } }}
          className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 1.3, duration: 0.7 } } }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button variant="glow" size="xl" onClick={() => scrollTo("portfolio")}>
            <Rocket /> Lihat Portfolio
          </Button>
          <Button variant="orbit" size="xl" onClick={() => scrollTo("contact")}>
            <Send /> Hubungi Saya
          </Button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollTo("about")}
        aria-label="Scroll ke About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary-glow"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
