import { valueProp } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function ValueProposition() {
  return (
    <section id="propuesta" className="scroll-mt-24 bg-piedra-100 py-20 text-oliva-900 lg:py-28">
      <div className="shell grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <SectionLabel index="02" tone="light">Propuesta de valor</SectionLabel>
          <h2 data-reveal className="display mt-5 max-w-xl text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95]">
            Una identidad que <em className="italic-accent text-terra-700">se reconoce</em>.
          </h2>
        </div>
        <div data-reveal>
          <p className="max-w-xl text-base leading-relaxed text-oliva-800">{valueProp}</p>
          <a href="#servicios" className="link-line mt-6 inline-flex items-center gap-3 text-sm font-semibold">
            Explora los servicios <Arrow className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
