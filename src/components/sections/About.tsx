import { motion } from "framer-motion";
import { Briefcase, ExternalLink, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { CountUp } from "@/components/space/CountUp";
import { SectionHeading } from "@/components/space/SectionHeading";
import { fadeUp, lineGrow, orbitReveal, stagger, viewportOnce } from "@/components/space/motion";
import { education, experience, profile, stats } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 · About Me" title="Kenalan dulu, yuk" />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Foto profil */}
          <motion.div variants={orbitReveal} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-primary opacity-30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 p-2 glow-strong glass-card">
              <img
                src={profile.photo}
                alt="Foto profil Aldi Nugroho"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                loading="lazy"
              />
            </div>
            <motion.span
              aria-hidden
              className="absolute -right-3 -top-3 text-4xl"
              animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              🪐
            </motion.span>
          </motion.div>

          {/* Bio */}
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-6">
            {profile.bio.map((p) => (
              <motion.p key={p.slice(0, 20)} variants={fadeUp} className="leading-relaxed text-muted-foreground md:text-lg">
                {p}
              </motion.p>
            ))}

            <motion.div variants={fadeUp}>
              <p className="mb-3 flex items-center gap-2 font-display text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-primary-glow" /> Minat & Hobi
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {profile.hobbies.map((h) => (
                  <motion.div
                    key={h.title}
                    whileHover={{ y: -4 }}
                    className="glass-card rounded-2xl p-4 transition-shadow hover:glow"
                  >
                    <div className="text-2xl">{h.emoji}</div>
                    <p className="mt-2 text-sm font-semibold">{h.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{h.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Pendidikan & pengalaman */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <motion.div variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={viewportOnce} className="glass-card rounded-3xl p-6 md:p-8">
            <motion.h3 variants={fadeUp} className="flex items-center gap-3 font-display text-lg font-semibold">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                <GraduationCap className="h-5 w-5" />
              </span>
              Riwayat Pendidikan
            </motion.h3>
            <motion.div variants={lineGrow} className="my-5 h-px origin-left bg-gradient-line" />
            <ol className="relative space-y-6 border-l border-primary/30 pl-6">
              {education.map((e) => (
                <motion.li key={e.school} variants={fadeUp} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary glow" />
                  <p className="font-mono text-xs text-primary-glow">{e.period}</p>
                  <p className="mt-1 font-semibold">{e.school}</p>
                  <p className="text-sm text-muted-foreground">
                    {e.major} · {e.status}
                  </p>
                  {e.address && e.mapsUrl && (
                    <a
                      href={e.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 flex items-start gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
                      <span className="flex-1">{e.address}</span>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-glow opacity-70 group-hover:opacity-100" />
                    </a>
                  )}
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewportOnce} className="glass-card rounded-3xl p-6 md:p-8">
            <motion.h3 variants={fadeUp} className="flex items-center gap-3 font-display text-lg font-semibold">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                <Briefcase className="h-5 w-5" />
              </span>
              Pengalaman
            </motion.h3>
            <motion.div variants={lineGrow} className="my-5 h-px origin-left bg-gradient-line" />
            <motion.p variants={fadeUp} className="font-semibold">
              {experience.title}
            </motion.p>
            <motion.p variants={fadeUp} className="flex items-center gap-1.5 text-sm text-primary-glow">
              <MapPin className="h-3.5 w-3.5" /> {experience.place}
            </motion.p>
            <ul className="mt-4 space-y-3">
              {experience.points.map((pt) => (
                <motion.li key={pt} variants={fadeUp} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />
                  {pt}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Statistik */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={orbitReveal}
              whileHover={{ y: -6 }}
              className="glass-card group relative overflow-hidden rounded-3xl p-5 text-center transition-shadow hover:glow md:p-6"
            >
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/20 blur-2xl transition-opacity group-hover:opacity-100" />
              <p className="font-display text-3xl font-bold text-gradient md:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-muted-foreground md:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
