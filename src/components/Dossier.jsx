import { useRef } from "react";
import { dossier, dossierImage } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Dossier({ onOpen }) {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * Math.min(track.clientWidth * 0.85, 560), behavior: "smooth" });
  };

  return (
    <section
      id="dossier"
      className="scroll-mt-24 bg-piedra-200 py-24 text-oliva-900 lg:py-32"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-oliva-900/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel tone="light">
              Dossier
            </SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.94]"
            >
              El manual <em className="italic-accent text-terra-700">de marca</em>.
            </h2>
            <p
              data-reveal
              style={{ "--d": "120ms" }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-oliva-800/75"
            >
              Una selección de láminas sobre la identidad y la estrategia de MORPHE Studio.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="eyebrow mr-2 text-oliva-800/50">{dossier.length} láminas</span>
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Ver láminas anteriores"
              className="grid h-11 w-11 place-items-center rounded-full border border-oliva-900/25 text-oliva-900 transition-colors hover:border-terra-600 hover:bg-terra-500 hover:text-oliva-950"
            >
              <Arrow className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Ver más láminas"
              className="grid h-11 w-11 place-items-center rounded-full border border-oliva-900/25 text-oliva-900 transition-colors hover:border-terra-600 hover:bg-terra-500 hover:text-oliva-950"
            >
              <Arrow className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="dossier-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {dossier.map((page, i) => (
            <button
              key={page.page}
              type="button"
              onClick={() => onOpen(i)}
              className="group w-[82vw] shrink-0 snap-start text-left sm:w-[52vw] lg:w-[34rem]"
              aria-label={`Abrir lámina ${page.page}: ${page.title}`}
            >
              <div className="relative overflow-hidden border border-oliva-900/15 bg-oliva-900">
                <img
                  src={dossierImage(page.page)}
                  alt={`Lámina ${page.page} del manual: ${page.title}`}
                  width="1400"
                  height="788"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-oliva-950/0 transition-colors duration-500 group-hover:bg-oliva-950/20" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-piedra-100/25 bg-oliva-950/55 px-3 py-1.5 font-mono text-[0.6rem] text-piedra-100 backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")} / {dossier.length}
                </span>
                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-piedra-100/30 bg-oliva-950/55 text-piedra-100 backdrop-blur-sm transition-colors group-hover:border-terra-400 group-hover:text-terra-300">
                  <Arrow className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="display text-[1.35rem] text-oliva-900">{page.title}</h3>
                <span className="text-[0.62rem] uppercase tracking-[0.14em] text-oliva-800/50">
                  {page.kicker}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 text-oliva-800/50">
          <span className="h-px flex-1 bg-oliva-900/15" />
          <span className="eyebrow text-[0.58rem]">Desliza horizontalmente</span>
          <span className="h-px flex-1 bg-oliva-900/15" />
        </div>
      </div>
    </section>
  );
}
