import { palette } from "../data.js";
import { SectionLabel } from "./UI.jsx";

export default function Palette() {
  return (
    <section
      id="paleta"
      className="scroll-mt-24 border-t border-piedra-100/10 bg-oliva-900 py-24 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="04">Paleta</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.96] text-piedra-50"
            >
              Elegancia,
              <br />
              modernidad y <em className="italic-accent">sobriedad</em>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              {palette.intro}
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {palette.colors.map((color, i) => (
            <article
              key={color.name}
              data-reveal
              style={{ "--d": `${i * 120}ms`, backgroundColor: color.hex, color: color.text }}
              className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1.5 md:min-h-[32rem] lg:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[0.7rem] opacity-60">0{i + 1}</span>
                <span className="font-mono text-[0.7rem] uppercase opacity-70">{color.hex}</span>
              </div>

              <div className="relative">
                <div className="eyebrow opacity-60">Color de marca</div>
                <h3 className="display mt-2 text-[clamp(2.8rem,4.6vw,4rem)] leading-none">
                  {color.name}
                </h3>
                <p className="mt-3 text-[0.72rem] uppercase tracking-[0.18em] opacity-80">
                  {color.role}
                </p>
                <div className="mt-5 h-px w-12 bg-current opacity-40 transition-all duration-500 group-hover:w-full group-hover:opacity-70" />
                <p className="mt-4 max-w-[16rem] text-[0.82rem] leading-relaxed opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                  {color.note}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border opacity-20 transition-transform duration-700 group-hover:scale-125"
                style={{ borderColor: color.text }}
              />
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-piedra-100/10 pt-5">
          <span className="eyebrow text-piedra-400">Sistema cromático · 03 colores</span>
          <div className="flex items-center gap-2">
            {palette.colors.map((color) => (
              <span
                key={color.hex}
                className="h-3 w-8"
                style={{ backgroundColor: color.hex }}
                title={`${color.name} ${color.hex}`}
              />
            ))}
          </div>
          <span className="eyebrow text-piedra-400">Contraste alto · Uso editorial</span>
        </div>
      </div>
    </section>
  );
}
