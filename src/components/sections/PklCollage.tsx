import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { stagger, viewportOnce } from "@/components/space/motion";
import { pklPhotos } from "@/data/profile";

// Rotasi & offset "acak" tapi tetap (agar tidak berubah tiap render).
const LAYOUT = [
  { r: -7, y: 10 },
  { r: 5, y: -14 },
  { r: -3, y: 18 },
  { r: 8, y: -6 },
  { r: -9, y: 4 },
  { r: 4, y: 20 },
  { r: -5, y: -10 },
];

export function PklCollage() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + pklPhotos.length) % pklPhotos.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : pklPhotos[open];

  return (
    <div id="bukti-pkl" className="mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary-glow">Bukti Dokumentasi</p>
        <h3 className="mt-3 font-display text-2xl font-semibold md:text-4xl">PKL Harco Mangga Dua</h3>
        <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
          Cabut IC, rakit PC, instal Windows, sampai servis PC matot yang akhirnya nyala lagi. Klik foto untuk melihat lebih jelas.
        </p>
      </motion.div>

      <motion.ul
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto flex max-w-5xl flex-wrap justify-center px-2"
      >
        {pklPhotos.map((photo, i) => {
          const l = LAYOUT[i % LAYOUT.length] ?? { r: 0, y: 0 };
          return (
            <motion.li
              key={photo.src}
              variants={{
                hidden: { opacity: 0, scale: 0.6, rotate: l.r * 3, y: 80 },
                show: {
                  opacity: 1,
                  scale: 1,
                  rotate: l.r,
                  y: l.y,
                  transition: { type: "spring", stiffness: 120, damping: 16 },
                },
              }}
              whileHover={{ scale: 1.1, rotate: 0, y: l.y - 12, zIndex: 20 }}
              className="relative -mx-1.5 -my-2 w-[48%] sm:-mx-4 sm:w-56 md:w-60"
              style={{ zIndex: i % 2 === 0 ? 2 : 1 }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full rounded-xl bg-polaroid p-2 pb-3 text-left shadow-[var(--shadow-card)] ring-1 ring-primary/30 transition-shadow hover:glow-strong sm:p-2.5 sm:pb-4"
                aria-label={`Lihat foto: ${photo.caption}`}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img src={photo.src} alt={photo.note} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 grid place-items-center bg-background/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-7 w-7 text-primary-glow" />
                  </div>
                </div>
                <p className="mt-2 truncate font-mono text-[11px] text-polaroid-foreground sm:text-xs">
                  <span className="text-primary-glow">#</span> {photo.caption}
                </p>
              </button>
            </motion.li>
          );
        })}
      </motion.ul>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-background/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
          >
            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="relative w-full max-w-3xl rounded-2xl bg-polaroid p-3 glow-strong"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={current.src} alt={current.note} className="max-h-[70vh] w-full rounded-xl object-contain" />
              <figcaption className="flex items-center justify-between gap-4 px-1 pt-3">
                <div>
                  <p className="font-display text-sm font-semibold">{current.caption}</p>
                  <p className="text-xs text-muted-foreground">{current.note}</p>
                </div>
                <span className="font-mono text-xs text-primary-glow">
                  {open + 1}/{pklPhotos.length}
                </span>
              </figcaption>
              <button type="button" onClick={close} aria-label="Tutup" className="glass absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full hover:text-primary-glow">
                <X className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => step(-1)} aria-label="Foto sebelumnya" className="glass absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:text-primary-glow">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Foto berikutnya" className="glass absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:text-primary-glow">
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
