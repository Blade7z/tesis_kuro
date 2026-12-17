import { manifesto, mission } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Manifesto() {
  return (
    <section id="manifiesto" className="relative scroll-mt-24 bg-oliva-900 py-24 lg:py-36">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="01">Quiénes somos</SectionLabel>
            <div className="mt-8 lg:sticky lg:top-28">
              <div data-reveal="left" className="relative">
                <img
                  src="/media/equipo-morphe.jpeg"
                  alt="Retrato ilustrado de los cuatro integrantes de Morphé Studio"
                  width="1122"
                  height="1402"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-oliva-950/90 to-transparent p-5">
                  <span className="eyebrow text-piedra-200">MORPHE © {new Date().getFullYear()}</span>
                  <span className="eyebrow text-piedra-300">Chiclayo</span>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-piedra-400">
                Un estudio que entiende la imagen como una forma de pensar la marca.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2
              data-reveal
              className="display text-[clamp(2.3rem,4.6vw,4.6rem)] leading-[1.02] text-piedra-50"
            >
              Las ideas tienen el poder de <em className="italic-accent">transformar</em> la
              manera en que las marcas se comunican y conectan con las personas.
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-[1.4fr_1fr] sm:items-start">
              <p data-reveal style={{ "--d": "120ms" }} className="max-w-xl text-base leading-relaxed text-piedra-300">
                {manifesto.body}
              </p>
              <a
                href="#proposito"
                data-reveal
                style={{ "--d": "200ms" }}
                className="group inline-flex items-center gap-3 self-start border-t border-piedra-100/15 pt-4 text-sm text-piedra-100 transition-colors hover:text-terra-300"
              >
                Conoce nuestro propósito
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-14 grid gap-10 border-t border-piedra-100/12 pt-8 md:grid-cols-2">
              <div data-reveal>
                <div className="eyebrow flex items-center gap-3 text-piedra-400">
                  <span className="text-terra-500">A</span>
                  <span className="h-px w-6 bg-piedra-100/25" />
                  Misión
                </div>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-piedra-200">
                  {mission.mission}
                </p>
              </div>
              <div data-reveal style={{ "--d": "120ms" }}>
                <div className="eyebrow flex items-center gap-3 text-piedra-400">
                  <span className="text-terra-500">B</span>
                  <span className="h-px w-6 bg-piedra-100/25" />
                  Visión
                </div>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-piedra-200">
                  {mission.vision}
                </p>
              </div>
            </div>

            <div className="mt-12" data-reveal style={{ "--d": "80ms" }}>
              <div className="eyebrow text-piedra-400">Valores</div>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {mission.values.map((value) => (
                  <li key={value}>
                    <span className="inline-flex items-center rounded-full border border-piedra-100/15 px-4 py-2 text-[0.72rem] uppercase tracking-[0.12em] text-piedra-200 transition-colors hover:border-terra-500/60 hover:text-terra-300">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
