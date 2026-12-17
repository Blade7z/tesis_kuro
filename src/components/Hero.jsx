import { images } from "../data.js";
import { Arrow, Seal } from "./UI.jsx";

export default function Hero() {
  const hero = images.hero;
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[100svh] overflow-hidden bg-oliva-950"
    >
      <div className="absolute inset-0">
        <img
          src={hero.src}
          srcSet={`${hero.srcSm} 900w, ${hero.src} ${hero.w}w`}
          sizes="100vw"
          width={hero.w}
          height={hero.h}
          alt={hero.alt}
          fetchPriority="high"
          className="hero-zoom h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-oliva-950/90 via-oliva-950/30 to-oliva-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-oliva-950/90 via-oliva-950/25 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 78% 18%, rgba(206,129,77,.18), transparent 60%)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 xl:block">
        <span className="eyebrow block rotate-180 text-[0.58rem] text-piedra-300/70 [writing-mode:vertical-rl]">
          Estudio creativo — Chiclayo, Perú
        </span>
      </div>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-28 lg:pb-10 lg:pt-36">
        <div className="fade-up flex flex-col gap-2 sm:flex-row sm:justify-between" style={{ "--d": "0.75s" }}>
          <div className="eyebrow text-piedra-300/80">Estudio creativo independiente</div>
          <div className="eyebrow text-piedra-300/80 sm:text-center">
            Chiclayo · Lambayeque · PE
          </div>
        </div>

        <div className="mt-16 max-w-6xl lg:mt-0">
          <div className="fade-up flex items-center gap-3" style={{ "--d": "0.6s" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-terra-400" />
            <span className="eyebrow text-piedra-200">Moda · Retail · Audiovisual</span>
          </div>

          <h1 className="mt-4 w-full max-w-[54rem]">
            <span className="rise" style={{ "--d": "0.3s" }}>
              <span>
                <svg viewBox="0 0 752 278" role="img" aria-label="Morphé Studio" className="block w-full">
                  <defs>
                    {/* Use each PNG's highest-contrast channel as opacity on the photograph. */}
                    <filter id="morphe-white" colorInterpolationFilters="sRGB">
                      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -20 0 0 20 0" />
                    </filter>
                    <filter id="studio-white" colorInterpolationFilters="sRGB">
                      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 -15 15 0" />
                    </filter>
                  </defs>
                  <image href="/media/morphe-title.png" width="728" height="244" filter="url(#morphe-white)" />
                  <image href="/media/studio-title.png" x="493" y="189" width="259" height="87" filter="url(#studio-white)" />
                </svg>
              </span>
            </span>
          </h1>

          <div className="mt-6 flex flex-col gap-7 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p
                className="display fade-up text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.05] text-piedra-100"
                style={{ "--d": "1.05s" }}
              >
                Ideas que <em className="italic-accent">toman forma</em>.
              </p>
            </div>

            <div
              className="fade-up flex flex-wrap items-center gap-3"
              style={{ "--d": "1.2s" }}
            >
              <a href="#loop-book" className="btn btn-solid">
                Ver Loop Book
                <Arrow className="h-4 w-4" />
              </a>
              <a href="#contacto" className="btn btn-ghost">
                Trabajemos juntos
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-end justify-between gap-8 border-t border-piedra-100/15 pt-5 lg:mt-16">
          <div className="flex items-center gap-4">
            <div className="scroll-cue h-10 w-px" aria-hidden="true" />
            <span className="eyebrow text-piedra-300/80">
              Desliza · Scroll
            </span>
          </div>
          <div className="hidden items-center gap-3 text-piedra-300 md:flex">
            <span className="eyebrow">Fotografía</span>
            <span className="h-1 w-1 rounded-full bg-terra-500" />
            <span className="eyebrow">Branding</span>
            <span className="h-1 w-1 rounded-full bg-terra-500" />
            <span className="eyebrow">Producción</span>
          </div>
          <div className="relative hidden h-28 w-28 text-piedra-200/80 lg:block">
            <Seal />
          </div>
        </div>
      </div>
    </section>
  );
}
