import { services } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-24 border-t border-piedra-100/10 bg-oliva-900 py-24 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="07">Servicios</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.94] text-piedra-50"
            >
              Lo que <em className="italic-accent">hacemos</em>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              Tres formas de acompañar una marca: construir su imagen, darle una
              experiencia y llevarla al mercado con campañas que se recuerdan.
            </p>
          </div>
        </div>

        <div className="mt-14 border-b border-piedra-100/12">
          {services.map((service, i) => (
            <article
              key={service.id}
              data-reveal
              style={{ "--d": `${i * 90}ms` }}
              className="group grid gap-5 border-t border-piedra-100/12 py-7 transition-colors duration-500 hover:border-terra-500/50 md:grid-cols-12 md:items-center md:gap-8 md:py-9"
            >
              <div className="flex items-center justify-between md:col-span-1 md:block">
                <span className="font-mono text-[0.7rem] text-piedra-500 transition-colors group-hover:text-terra-400">
                  {service.index}
                </span>
                <Arrow className="h-4 w-4 text-piedra-500 transition-all group-hover:translate-x-1 group-hover:text-terra-400 md:mt-4 md:hidden" />
              </div>

              <div className="md:col-span-4">
                <h3 className="display text-[clamp(2rem,3.4vw,3.2rem)] leading-none text-piedra-50 transition-colors duration-500 group-hover:text-terra-200">
                  {service.name}
                </h3>
                <div className="eyebrow mt-3 text-terra-400/90">{service.kicker}</div>
              </div>

              <p className="max-w-md text-[0.9rem] leading-relaxed text-piedra-300 md:col-span-4">
                {service.text}
              </p>

              <div className="relative overflow-hidden bg-oliva-950 md:col-span-3">
                <img
                  src={`/media/${service.image}.webp`}
                  width="900"
                  height="506"
                  alt={`${service.name} — ${service.kicker}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-oliva-950/25 transition-opacity duration-500 group-hover:opacity-0" />
              </div>

              <div className="hidden md:col-span-12 md:block">
                <div className="h-px w-0 bg-terra-500/70 transition-all duration-700 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-terra-500/30 bg-oliva-850 p-6 sm:flex-row sm:items-center lg:p-8">
          <p className="display max-w-2xl text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.15] text-piedra-100">
            Estrategia, dirección de arte y producción.{" "}
            <em className="italic-accent">Una visión fresca del universo fashion.</em>
          </p>
          <a href="#contacto" className="btn btn-solid shrink-0">
            Trabajemos juntos
            <Arrow className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
