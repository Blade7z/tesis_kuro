import { useCallback, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Purpose from "./components/Purpose.jsx";
import Identity from "./components/Identity.jsx";
import Palette from "./components/Palette.jsx";
import Gallery from "./components/Gallery.jsx";
import Market from "./components/Market.jsx";
import Services from "./components/Services.jsx";
import Team from "./components/Team.jsx";
import Dossier from "./components/Dossier.jsx";
import Footer from "./components/Footer.jsx";
import Lightbox from "./components/Lightbox.jsx";
import { Grain, Marquee, ScrollProgress } from "./components/UI.jsx";
import { dossier, gallery, mission } from "./data.js";
import { useParallax, useRevealObserver } from "./hooks.js";

export default function App() {
  useRevealObserver();
  useParallax();
  const [view, setView] = useState(null);

  const close = useCallback(() => setView(null), []);
  const navigate = useCallback((dir) => {
    setView((current) => {
      if (!current) return current;
      const total = current.type === "gallery" ? gallery.length : dossier.length;
      return { ...current, index: (current.index + dir + total) % total };
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-oliva-900">
      <ScrollProgress />
      <Grain />
      <Nav />

      <main>
        <Hero />

        <div className="border-y border-piedra-100/10 bg-oliva-800 py-4 lg:py-5">
          <Marquee
            items={mission.values.map((value) => value.toUpperCase())}
            speed="42s"
            className="display text-[1.35rem] tracking-[0.02em] text-piedra-100 sm:text-[1.6rem] lg:text-[2rem]"
          />
        </div>

        <Manifesto />
        <Purpose />
        <Identity />
        <Palette />
        <Gallery onOpen={(index) => setView({ type: "gallery", index })} />
        <Market />
        <Services />
        <Team />
        <Dossier onOpen={(index) => setView({ type: "dossier", index })} />
      </main>

      <Footer />

      {view && (
        <Lightbox
          view={view}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </div>
  );
}
