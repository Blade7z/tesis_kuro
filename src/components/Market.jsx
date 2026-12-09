import { market } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Market() {
  return (
    <section
      id="mercado"
      className="scroll-mt-24 bg-piedra-100 py-24 text-oliva-900 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="06" tone="light">
              Mercado
            </SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.94]"
            >
              Una oportunidad
              <br />
              en <em className="italic-accent text-terra-700">Chiclayo</em>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--d": "100ms" }} className="text-sm leading-relaxed text-oliva-800/80">
              {market.opportunity}
            </p>
          </div>
        </div>

        <figure data-reveal="scale" className="relative mt-12 overflow-hidden bg-oliva-900">
          <img
            src="/media/retail.webp"
            srcSet="/media/retail-sm.webp 900w, /media/retail.webp 1600w"
            sizes="100vw"
            width="1600"
            height="1115"
            alt="Escena de retail y moda urbana en Chiclayo"
            loading="lazy"
            className="h-[42vh] w-full object-cover sm:h-[52vh] lg:h-[62vh]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-oliva-950/85 via-oliva-950/10 to-oliva-950/30" />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-piedra-100 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <div className="eyebrow text-terra-300">Lambayeque · Perú</div>
              <p className="display mt-2 text-[clamp(1.8rem,3.4vw,3rem)] leading-none">
                Moda & retail
              </p>
            </div>
            <div className="max-w-xs text-[0.75rem] leading-relaxed text-piedra-200/80">
              Tiendas, boutiques, calzado y emprendimientos digitales compiten por una
              presencia visual propia.
            </div>
          </figcaption>
        </figure>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between border-b border-oliva-900/20 pb-4">
              <h3 className="display text-[clamp(1.8rem,2.6vw,2.4rem)]">Oportunidades</h3>
              <span className="eyebrow text-oliva-800/50">04 segmentos</span>
            </div>
            <ul>
              {market.segments.map((segment, i) => (
                <li key={segment} data-reveal style={{ "--d": `${i * 70}ms` }}>
                  <div className="group flex items-center justify-between gap-4 border-b border-oliva-900/12 py-5 transition-colors hover:border-terra-500/60">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.65rem] text-terra-700">
                        0{i + 1}
                      </span>
                      <span className="font-sans text-[0.95rem] text-oliva-900 transition-transform duration-300 group-hover:translate-x-1">
                        {segment}
                      </span>
                    </div>
                    <Arrow className="h-4 w-4 shrink-0 text-oliva-800/30 transition-colors group-hover:text-terra-600" />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-end justify-between border-b border-oliva-900/20 pb-4">
              <h3 className="display text-[clamp(1.8rem,2.6vw,2.4rem)]">Demanda</h3>
              <span className="eyebrow text-oliva-800/50">Chiclayo</span>
            </div>
            <p data-reveal className="mt-6 text-sm leading-[1.8] text-oliva-800/85">
              {market.demand}
            </p>

            <div className="mt-8">
              <div className="eyebrow text-oliva-800/50">Servicios demandados</div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {market.demanded.map((service, i) => (
                  <li
                    key={service}
                    data-reveal
                    style={{ "--d": `${i * 60}ms` }}
                    className="flex items-center gap-3 border border-oliva-900/15 bg-piedra-50/60 px-4 py-3.5 transition-colors hover:border-terra-500/70 hover:bg-piedra-50"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-terra-500" />
                    <span className="text-[0.78rem] uppercase tracking-[0.08em] text-oliva-900">
                      {service}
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
