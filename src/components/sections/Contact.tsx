import { motion } from "framer-motion";
import { ExternalLink, Instagram, MapPin, MessageCircle, Music2 } from "lucide-react";
import { SectionHeading } from "@/components/space/SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/components/space/motion";
import { contactSubtitle, profile, socials } from "@/data/profile";
import { Comments } from "./Comments";

const ICONS = { whatsapp: MessageCircle, instagram: Instagram, tiktok: Music2 } as const;

export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="03 · Contact" title="Mari terhubung" subtitle={contactSubtitle} />

        <div className="mx-auto max-w-2xl">
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex flex-col gap-4">
            {socials.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.a
                  key={s.name}
                  variants={fadeUp}
                  whileHover={{ x: 6 }}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center gap-4 rounded-2xl p-4 transition-shadow hover:glow"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary-glow ring-1 ring-primary/30 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{s.name}</span>
                    <span className="block text-xs text-muted-foreground">{s.handle}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary-glow" />
                </motion.a>
              );
            })}
            <motion.a
              variants={fadeUp}
              whileHover={{ x: 6 }}
              href={profile.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-primary/50 bg-primary/10 p-4 glow transition-shadow hover:glow-strong"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">Lokasi</span>
                <span className="block text-xs text-muted-foreground">{profile.location}</span>
              </span>
              <ExternalLink className="h-4 w-4 text-primary-glow" />
            </motion.a>
          </motion.div>
        </div>

        <Comments />
      </div>
    </section>
  );
}
