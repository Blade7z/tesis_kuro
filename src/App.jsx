import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Purpose from "./components/Purpose.jsx";
import Market from "./components/Market.jsx";
import Services from "./components/Services.jsx";
import Team from "./components/Team.jsx";
import ValueProposition from "./components/ValueProposition.jsx";
import Process from "./components/Process.jsx";
import Work from "./components/Work.jsx";
import Footer from "./components/Footer.jsx";
import { Grain, Marquee, ScrollProgress } from "./components/UI.jsx";
import { mission } from "./data.js";
import { useParallax, useRevealObserver } from "./hooks.js";

export default function App() {
  useRevealObserver();
  useParallax();

  return (
    <div className="relative min-h-screen bg-oliva-900">
      <ScrollProgress />
      <Grain />
      <Nav />

      <main id="contenido" tabIndex={-1}>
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
        <ValueProposition />
        <Team />
        <Process />
        <Services />
        <Work />
        <Market />
      </main>

      <Footer />
    </div>
  );
}
