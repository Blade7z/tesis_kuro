import { brand, navLinks } from "../data.js";
import { Arrow, SectionLabel } from "./UI.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden border-t border-piedra-100/10 bg-oliva-950 pt-24 lg:pt-32"
    >
      <div className="shell relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel index="08">Contacto</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.9rem,6vw,6rem)] leading-[0.92] text-piedra-50"
            >
              ¡Trabajemos
              <br />
              <em className="italic-accent">juntos</em>!
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-piedra-300">
              Cuéntanos tu idea. Convirtamos tu marca en una propuesta que se vea, se sienta y se recuerde.
            </p>
            <div className="mt-8 border-t border-piedra-100/15 pt-5">
              <p className="eyebrow text-terra-300">Datos de contacto de ejemplo</p>
              <p className="mt-3 text-sm text-piedra-200">{brand.email}</p>
              <p className="mt-2 text-sm text-piedra-200">Instagram y TikTok · {brand.socialHandle}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-piedra-100/12 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="display text-3xl text-piedra-50">MORPHE</div>
            <div className="eyebrow mt-1 text-[0.6rem] text-piedra-400">Studio</div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-piedra-400">
              Estudio creativo de moda y retail. Diseño estratégico, fotografía y
              producción audiovisual desde Chiclayo para el mundo.
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-4">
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
              <li>
                <a
                  href="#recursos"
                  className="link-line text-[0.78rem] text-piedra-300 transition-colors hover:text-piedra-50"
                >
                  Identidad y archivo
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <div className="eyebrow text-piedra-500">Estudio</div>
            <address className="mt-4 space-y-1 text-[0.78rem] not-italic leading-relaxed text-piedra-300">
              <div>{brand.city}</div>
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
