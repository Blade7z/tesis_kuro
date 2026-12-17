import { team } from "../data.js";
import { SectionLabel } from "./UI.jsx";

export default function Team() {
  return (
    <section id="equipo" className="scroll-mt-24 bg-oliva-950 py-20 lg:py-28">
      <div className="shell">
        <SectionLabel index="03">El equipo</SectionLabel>
        <h2 data-reveal className="display mt-5 text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95] text-piedra-50">
          Cuatro miradas, un <em className="italic-accent">estudio</em>.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <article
              key={member.name}
              data-reveal
              style={{ "--d": `${index * 70}ms` }}
              className="border border-piedra-100/15 bg-oliva-900 p-6"
            >
              <p className="eyebrow text-terra-300">{member.role}</p>
              <h3 className="display mt-3 text-[1.85rem] leading-tight text-piedra-50">{member.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-piedra-300">{member.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
