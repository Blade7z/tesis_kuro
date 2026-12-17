import { portfolioUrl, projects, services } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";
import LoopBook from "./LoopBook.jsx";

export default function Work() {
  return (
    <section id="trabajo" className="scroll-mt-24 border-t border-piedra-100/10 bg-oliva-950 py-20 lg:py-28">
      <div className="shell">
        <SectionLabel index="06">Nuestro trabajo</SectionLabel>
        <div className="mt-5 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 data-reveal className="display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95] text-piedra-50">
            Ideas en <em className="italic-accent">acción</em>.
          </h2>
          <a href={portfolioUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Portafolio en Canva <Arrow className="h-4 w-4" />
          </a>
        </div>
        <LoopBook />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {projects.map(({ title, serviceId, text, credit }) => (
            <article key={title} data-reveal className="flex flex-col border border-piedra-100/15 bg-oliva-900 p-6 lg:p-8">
              <a href={`#${serviceId}`} className="eyebrow self-start text-terra-300 hover:underline">
                {services.find((service) => service.id === serviceId).name}
              </a>
              <h3 className="display mt-4 text-3xl leading-tight text-piedra-50">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-piedra-300">{text}</p>
              {credit && (
                <p className="mt-6 border-t border-piedra-100/15 pt-4 text-xs text-piedra-300">{credit}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
