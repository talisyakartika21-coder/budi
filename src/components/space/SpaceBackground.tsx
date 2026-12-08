import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number; drift: number };

/** Bintang berkelap-kelip pelan di canvas + nebula lembut. Tidak menangkap klik. */
export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const starColor = getComputedStyle(document.documentElement).getPropertyValue("--star").trim() || "white";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((width * height) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.2,
        base: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.8 + 0.3,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.04 + 0.01,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = starColor;
      for (const s of stars) {
        const twinkle = reduce ? 1 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase);
        ctx.globalAlpha = s.base * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduce) {
          s.y -= s.drift;
          if (s.y < -2) s.y = height + 2;
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="nebula-blob left-[-10%] top-[-10%] h-[50vmax] w-[50vmax] animate-[pulse_14s_ease-in-out_infinite] opacity-40" />
      <div className="nebula-blob bottom-[-20%] right-[-15%] h-[55vmax] w-[55vmax] animate-[pulse_18s_ease-in-out_infinite] opacity-30" />
      <div className="nebula-blob left-[40%] top-[45%] h-[30vmax] w-[30vmax] animate-[pulse_22s_ease-in-out_infinite] opacity-20" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)]" />
    </div>
  );
}
