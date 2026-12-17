import { process } from "../data.js";
import { SectionLabel } from "./UI.jsx";

export default function Process() {
  return (
    <section id="metodologia" className="scroll-mt-24 bg-piedra-100 py-20 text-oliva-900 lg:py-28">
      <div className="shell">
        <SectionLabel index="04" tone="light">Metodología de trabajo</SectionLabel>
        <h2 data-reveal className="display mt-5 max-w-3xl text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95]">
          Del concepto a la campaña, <em className="italic-accent text-terra-700">paso a paso</em>.
        </h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {process.map(({ title, text }, index) => (
            <li key={title} data-reveal style={{ "--d": `${index * 70}ms` }} className="border-t border-oliva-900/25 pt-5">
              <span className="font-mono text-xs text-terra-700" aria-hidden="true">0{index + 1}</span>
              <h3 className="display mt-3 text-3xl">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-oliva-800">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
