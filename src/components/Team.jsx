import { team } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

function Member({ member, index, lead = false }) {
  const initials = member.name
    .split(" ")
    .slice(0, 1)
    .map((word) => word[0])
    .join("");
  return (
    <article
      data-reveal
      style={{ "--d": `${index * 100}ms` }}
      className={`card-lift group flex flex-col justify-between border p-6 transition-colors duration-500 lg:p-7 ${
        lead
          ? "border-terra-500/45 bg-oliva-850"
          : "border-piedra-100/12 bg-oliva-900/40 hover:border-terra-500/50 hover:bg-oliva-850"
      }`}
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="display text-[3.2rem] leading-none text-terra-400/90">
            {initials}
          </span>
          <span className="font-mono text-[0.65rem] text-piedra-500">
            {lead ? "CEO" : `0${index + 1}`}
          </span>
        </div>
        <div className="eyebrow mt-6 text-[0.58rem] text-terra-400">{member.role}</div>
        <h3 className="display mt-2 text-[1.9rem] leading-[1.05] text-piedra-50">
          {member.name}
        </h3>
      </div>
      <div className="mt-6">
        <p className="text-[0.84rem] leading-relaxed text-piedra-300">{member.text}</p>
        <div className="mt-5 flex items-center justify-between border-t border-piedra-100/10 pt-3">
          <span className="eyebrow text-[0.55rem] text-piedra-500">{member.area}</span>
          <Arrow className="h-4 w-4 text-piedra-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-terra-400" />
        </div>
      </div>
    </article>
  );
}

export default function Team() {
  const [ceo, ...rest] = team;
  return (
    <section
      id="equipo"
      className="scroll-mt-24 border-t border-piedra-100/10 bg-oliva-950 py-24 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="08">Equipo</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[0.94] text-piedra-50"
            >
              Cuatro miradas,
              <br />
              un <em className="italic-accent">estudio</em>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              Una estructura pequeña y directa. Cada área tiene nombre y responsabilidad:
              la creatividad, la estrategia, la producción y la gestión trabajan en la
              misma mesa.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="mx-auto max-w-xl">
            <Member member={ceo} index={0} lead />
          </div>

          <div className="mx-auto hidden w-full max-w-4xl md:block" aria-hidden="true">
            <div className="mx-auto h-10 w-px bg-piedra-100/15" />
            <div className="grid grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex justify-center">
                  <div className="h-10 w-px bg-piedra-100/15" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:mt-0 md:grid-cols-3">
            {rest.map((member, i) => (
              <Member key={member.name} member={member} index={i + 1} />
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-piedra-100/10 pt-5">
          <span className="eyebrow text-piedra-400">Organigrama · 2026</span>
          <span className="eyebrow text-piedra-500">Chiclayo, Perú</span>
        </div>
      </div>
    </section>
  );
}
