import { createFileRoute } from "@tanstack/react-router";
import { ClickPlanets } from "@/components/space/ClickPlanets";
import { Navbar } from "@/components/space/Navbar";
import { SpaceBackground } from "@/components/space/SpaceBackground";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aldi Nugroho — Portfolio Pelajar TKJ & PC Troubleshooter" },
      {
        name: "description",
        content:
          "Portfolio Aldi Nugroho, pelajar TKJ SMK Bina Mandiri Kota Bekasi: rakit PC, rework IC, instal Windows, servis PC matot, dan project web.",
      },
      { property: "og:title", content: "Aldi Nugroho — Portfolio Pelajar TKJ" },
      {
        property: "og:description",
        content: "Rakit PC, servis PC matot, dan project web bertema luar angkasa dari Aldi Nugroho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <SpaceBackground />
      <ClickPlanets />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <footer className="border-t border-border px-5 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Aldi Nugroho
      </footer>
    </div>
  );
}
