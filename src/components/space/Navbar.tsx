import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3"
      aria-label="Navigasi utama"
    >
      <div className="glass glow flex items-center gap-1 rounded-full p-1.5">
        <a href="#home" onClick={go("home")} className="hidden px-3 font-display text-sm font-semibold sm:block">
          AN<span className="text-primary-glow">.</span>
        </a>
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={go(l.id)}
            className={cn(
              "relative rounded-full px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
              active === l.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active === l.id && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-primary glow"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            {l.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
