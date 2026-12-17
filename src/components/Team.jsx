import { team } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Team() {
  return (
    <section id="equipo" className="scroll-mt-24 bg-oliva-950 py-20 lg:py-28">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionLabel index="03">El equipo</SectionLabel>
          <h2 data-reveal className="display mt-5 text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.95] text-piedra-50">
            Cuatro miradas, un <em className="italic-accent">estudio</em>.
          </h2>
          <a
            href="/media/organigrama-morphe.jpeg"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 border-b border-terra-400/50 pb-1 text-sm text-terra-300 hover:text-piedra-50"
          >
            Ver organigrama original <Arrow className="h-4 w-4 -rotate-45" />
          </a>
        </div>
        <div className="team-chart" role="group" aria-label="Organigrama de Morphé Studio">
          {team.map((member, index) => (
            <article
              key={member.name}
              data-reveal
              style={{ "--d": `${index * 70}ms` }}
              className="relative border border-piedra-100/15 bg-oliva-900 px-2 py-4 text-center first:border-terra-400/60 sm:p-5"
            >
              <h3 className="display text-xl leading-tight text-balance text-piedra-50 sm:text-[1.65rem]">{member.name}</h3>
              <p className="eyebrow mt-2 text-balance text-terra-300 max-sm:tracking-wider">{member.role}</p>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-piedra-300 sm:text-sm">{member.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
