import { purpose } from "../data.js";
import { SectionLabel } from "./UI.jsx";

export default function Purpose() {
  return (
    <section
      id="proposito"
      className="relative scroll-mt-24 overflow-hidden border-t border-piedra-100/10 bg-oliva-950 py-20 lg:py-28"
      aria-labelledby="proposito-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full border border-terra-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[22rem] w-[22rem] rounded-full border border-piedra-100/8"
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>Propósito</SectionLabel>
            <h2
              id="proposito-title"
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.96] text-piedra-50"
            >
              El <em className="italic-accent">círculo dorado</em>
              <br />
              de Simon Sinek
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              Empezamos por el porqué. Del propósito al método y al resultado, cada proyecto
              se ordena para que la forma tenga sentido.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {purpose.map((item, i) => (
            <article
              key={item.title}
              data-reveal
              style={{ "--d": `${i * 130}ms` }}
              className={`card-lift group relative flex min-h-[21rem] flex-col justify-between border border-piedra-100/12 bg-oliva-900/40 p-6 hover:border-terra-500/60 hover:bg-oliva-850 lg:min-h-[25rem] lg:p-8 ${
                i === 1 ? "md:mt-10" : i === 2 ? "md:mt-20" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.7rem] text-piedra-400">0{i + 1}</span>
                <span className="text-terra-500" aria-hidden="true">
                  ✦
                </span>
              </div>
              <div>
                <div className="eyebrow text-piedra-400">{item.tag}</div>
                <h3 className="display mt-3 text-[2.3rem] text-piedra-50 lg:text-[2.7rem]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-piedra-300">
                  {item.text}
                </p>
              </div>
              <div className="mt-8 h-px w-full bg-piedra-100/10 transition-colors duration-500 group-hover:bg-terra-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
