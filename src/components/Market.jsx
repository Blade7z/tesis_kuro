import { market } from "../data.js";
import { Photo, SectionLabel } from "./UI.jsx";

export default function Market() {
  return (
    <section id="mercado" className="scroll-mt-24 bg-piedra-100 py-20 text-oliva-900 lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionLabel index="07" tone="light">Nuestros clientes</SectionLabel>
          <h2 data-reveal className="display mt-5 text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95]">
            Moda y retail en <em className="italic-accent text-terra-700">Chiclayo</em>.
          </h2>
          <p data-reveal className="mt-6 max-w-lg text-base leading-relaxed text-oliva-800">
            Trabajamos con tiendas de ropa, boutiques, marcas de calzado y emprendimientos digitales de Chiclayo y Lambayeque.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {market.segments.map((segment) => (
              <li key={segment} className="border border-oliva-900/20 px-3 py-2 text-xs">{segment}</li>
            ))}
          </ul>
        </div>
        <Photo image="retail" ratio="4 / 3" sizes="(max-width: 1023px) 92vw, 46vw" />
      </div>
    </section>
  );
}
