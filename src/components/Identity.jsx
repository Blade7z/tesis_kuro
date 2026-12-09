import { typography, valueProp } from "../data.js";
import { SectionLabel } from "./UI.jsx";

export default function Identity() {
  return (
    <section
      id="identidad"
      className="scroll-mt-24 bg-piedra-100 py-24 text-oliva-900 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="03" tone="light">
              Identidad
            </SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.96]"
            >
              La marca, en su
              <br />
              <em className="italic-accent text-terra-700">forma</em> más pura.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-oliva-800/80">
              Un logotipo sobrio, una paleta terrosa y dos tipografías que se equilibran.
              El sistema está pensado para moverse entre lo editorial y lo comercial sin
              perder carácter.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <figure data-reveal className="lg:col-span-7">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-oliva-900 p-8 sm:p-12">
              <img
                src="/media/logo-lockup.png"
                alt="Logotipo de MORPHE Studio, versión principal"
                width="1085"
                height="363"
                loading="lazy"
                className="w-[82%] max-w-[34rem]"
              />
              <span className="eyebrow absolute left-5 top-5 text-[0.58rem] text-piedra-400">
                03 / Logo
              </span>
              <span className="eyebrow absolute right-5 top-5 text-[0.58rem] text-piedra-500">
                Positivo
              </span>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between text-[0.7rem] uppercase tracking-[0.14em] text-oliva-800/70">
              <span>Logotipo — versión principal</span>
              <span className="font-mono text-[0.65rem]">MORPHE ©</span>
            </figcaption>
          </figure>

          <figure data-reveal style={{ "--d": "120ms" }} className="lg:col-span-5">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-oliva-900/15 bg-piedra-50 p-8 sm:p-12">
              <img
                src="/media/logo-wordmark-terracotta.png"
                alt="Variante del logotipo de MORPHE Studio en terracota"
                width="652"
                height="218"
                loading="lazy"
                className="w-[78%] max-w-[22rem]"
              />
              <span className="eyebrow absolute right-5 top-5 text-[0.58rem] text-oliva-800/50">
                Acento
              </span>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between text-[0.7rem] uppercase tracking-[0.14em] text-oliva-800/70">
              <span>Variante sobre piedra</span>
              <span className="font-mono text-[0.65rem]">#CE814D</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-20 grid gap-8 border-t border-oliva-900/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="eyebrow text-oliva-800/60">Propuesta de valor</div>
            <h3 className="display mt-4 text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[1.05]">
              Auténtica y
              <br />
              <em className="italic-accent text-terra-700">diferenciadora</em>.
            </h3>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p
              data-reveal
              className="text-[clamp(1rem,1.35vw,1.15rem)] leading-[1.75] text-oliva-800"
            >
              {valueProp}
            </p>
          </div>
        </div>

        <div className="mt-24">
          <div className="flex flex-col gap-4 border-b border-oliva-900/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="eyebrow text-oliva-800/60">Sistema tipográfico</div>
              <h3 className="display mt-3 text-[clamp(2.2rem,4vw,3.6rem)] leading-none">
                Dos voces, una <em className="italic-accent text-terra-700">identidad</em>.
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-oliva-800/70">
              {typography.intro}
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <figure data-reveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-terra-600">
                <img
                  src="/media/specimen.webp"
                  alt="Muestra tipográfica original de Sinnora Deboris"
                  width="1600"
                  height="1318"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-oliva-950/70 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-piedra-100">
                  <span className="display text-2xl italic">Sinnora Deboris</span>
                  <span className="eyebrow text-[0.58rem] text-piedra-200">Specimen</span>
                </figcaption>
              </div>
            </figure>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {typography.families.map((family, i) => (
                <article
                  key={family.name}
                  data-reveal
                  style={{ "--d": `${i * 120}ms` }}
                  className="flex flex-col justify-between border border-oliva-900/15 bg-piedra-50 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[0.58rem] text-oliva-800/60">{family.kind}</span>
                    <span className="font-mono text-[0.6rem] text-oliva-800/40">Aa — Zz</span>
                  </div>
                  <div
                    className={`mt-8 leading-[0.8] ${
                      i === 0 ? "font-display italic" : "font-sans font-light"
                    } text-[clamp(4.5rem,8vw,6.5rem)] text-oliva-900`}
                  >
                    Aa
                  </div>
                  <div className="mt-8 border-t border-oliva-900/15 pt-4">
                    <h4 className="display text-2xl">{family.name}</h4>
                    <p className="mt-2 break-all font-mono text-[0.58rem] leading-relaxed tracking-[0.12em] text-oliva-800/60">
                      {family.alphabet}
                    </p>
                    <p className="mt-4 text-[0.82rem] leading-relaxed text-oliva-800/80">
                      {family.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
