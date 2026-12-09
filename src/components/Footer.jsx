import { brand, navLinks } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden border-t border-piedra-100/10 bg-oliva-950 pt-24 lg:pt-32"
    >
      <div className="shell relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="10">Contacto</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.9rem,7.4vw,7rem)] leading-[0.92] text-piedra-50"
            >
              ¿Creamos algo
              <br />
              <em className="italic-accent">juntos</em>?
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              Cuéntanos sobre tu marca, tu colección o tu próxima campaña. Respondemos
              con una primera lectura creativa.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${brand.email}`} className="btn btn-solid">
                Escríbenos
                <Arrow className="h-4 w-4" />
              </a>
              <a href="#dossier" className="btn btn-ghost">
                Ver dossier
              </a>
            </div>
          </div>
        </div>

        <a
          href={`mailto:${brand.email}`}
          data-reveal
          className="group mt-16 flex flex-col gap-2 border-y border-piedra-100/12 py-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="eyebrow text-terra-400">Escríbenos</span>
          <span className="display flex items-center gap-4 text-[clamp(1.4rem,3.4vw,2.8rem)] text-piedra-100 transition-colors group-hover:text-terra-300">
            {brand.email}
            <Arrow className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </span>
        </a>

        <div className="grid gap-10 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="display text-3xl text-piedra-50">MORPHE</div>
            <div className="eyebrow mt-1 text-[0.6rem] text-piedra-400">Studio</div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-piedra-400">
              Estudio creativo de moda y retail. Diseño estratégico, fotografía y
              producción audiovisual desde Chiclayo para el mundo.
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-3">
            <div className="eyebrow text-piedra-500">Secciones</div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="link-line text-[0.78rem] text-piedra-300 transition-colors hover:text-piedra-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <div className="eyebrow text-piedra-500">Social</div>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line text-[0.78rem] text-piedra-300 transition-colors hover:text-piedra-50"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#archivo"
                  className="link-line text-[0.78rem] text-piedra-300 transition-colors hover:text-piedra-50"
                >
                  Archivo
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="link-line text-[0.78rem] text-piedra-300 transition-colors hover:text-piedra-50"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-piedra-500">Estudio</div>
            <address className="mt-4 space-y-1 text-[0.78rem] not-italic leading-relaxed text-piedra-300">
              <div>{brand.city}</div>
              <div>Lambayeque, PE</div>
              <div className="text-piedra-500">{brand.year}</div>
            </address>
            <a
              href="#inicio"
              className="mt-4 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-piedra-300 transition-colors hover:text-terra-300"
            >
              Volver arriba
              <Arrow className="h-3.5 w-3.5 -rotate-90" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-piedra-100/10 py-6 text-[0.66rem] uppercase tracking-[0.14em] text-piedra-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {brand.year} MORPHE Studio</span>
          <span className="normal-case tracking-normal text-piedra-500">
            Manual de marca: Bill Chávez · Jorge Flores · Phebe Guerra · Dani Díaz
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="relative -mb-[2vw] overflow-hidden">
        <div className="stroke-text display select-none whitespace-nowrap px-3 text-center text-[clamp(5rem,21vw,19rem)] leading-[0.72]">
          MORPHE
        </div>
      </div>
    </footer>
  );
}
