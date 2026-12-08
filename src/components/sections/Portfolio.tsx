import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, FolderKanban } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/space/SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/components/space/motion";
import { projects, techStack } from "@/data/profile";
import { cn } from "@/lib/utils";
import { PklCollage } from "./PklCollage";

const TABS = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "stack", label: "Tech Stack", icon: Cpu },
] as const;

type TabId = (typeof TABS)[number]["id"];

const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Portfolio() {
  const [tab, setTab] = useState<TabId>("projects");

  return (
    <section id="portfolio" className="relative px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 · Portfolio"
          title="Project & Keahlian"
          subtitle="Gabungan project web dan studi kasus hardware dari bengkel servis sampai lab sekolah."
        />

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-10 flex justify-center">
          <div role="tablist" className="glass inline-flex gap-1 rounded-full p-1.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                  tab === t.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab === t.id && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 -z-10 rounded-full bg-primary glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {tab === "projects" ? (
            <motion.div
              key="projects"
              variants={stagger(0.1)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
              className="grid gap-5 md:grid-cols-2"
            >
              {projects.map((p) => (
                <motion.article
                  key={p.title}
                  variants={cardIn}
                  whileHover={{ y: -6 }}
                  className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-shadow hover:glow md:p-7"
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-2xl ring-1 ring-primary/30">{p.emoji}</span>
                    <span className="rounded-full border border-primary/30 px-3 py-1 font-mono text-[11px] text-primary-glow">{p.category}</span>
                  </div>
                  <h3 className="relative mt-5 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="relative mt-6 flex gap-3">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-glow transition-colors hover:text-foreground"
                      >
                        {l.label} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="stack"
              variants={stagger(0.15)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
              className="grid gap-5 md:grid-cols-2"
            >
              {techStack.map((g) => (
                <motion.div key={g.group} variants={cardIn} className="glass-card rounded-3xl p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-2xl ring-1 ring-primary/30">{g.icon}</span>
                    <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                  </div>
                  <motion.ul variants={stagger(0.06, 0.2)} className="mt-6 flex flex-wrap gap-2.5">
                    {g.items.map((item) => (
                      <motion.li
                        key={item}
                        variants={{ hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1 } }}
                        whileHover={{ scale: 1.06 }}
                        className="flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-sm transition-colors hover:border-primary hover:glow"
                      >
                        <Code2 className="h-3.5 w-3.5 text-primary-glow" />
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <PklCollage />
      </div>
    </section>
  );
}
