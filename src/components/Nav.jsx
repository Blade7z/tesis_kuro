import { useEffect, useState } from "react";
import { navLinks } from "../data.js";
import { useActiveSection, useLockBody, useScrolled } from "../hooks.js";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(30);
  const active = useActiveSection(navLinks.map((l) => l.id));
  useLockBody(open);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-piedra-100 focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-oliva-900"
      >
        Saltar al contenido
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-piedra-100/10 bg-oliva-950/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            className="group flex items-baseline gap-2.5"
            aria-label="MORPHE Studio — inicio"
          >
            <span className="display text-[1.55rem] tracking-[0.02em] text-piedra-50 transition-colors group-hover:text-terra-300 lg:text-[1.75rem]">
              MORPHE
            </span>
            <span className="eyebrow hidden text-[0.6rem] text-piedra-400 transition-colors group-hover:text-terra-400 sm:block">
              Studio
            </span>
          </a>

          <nav aria-label="Secciones" className="hidden items-center gap-5 xl:flex">
            {navLinks.slice(0, -1).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className={`link-line relative text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                  active === link.id
                    ? "text-terra-300"
                    : "text-piedra-200/80 hover:text-piedra-50"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contacto" className="btn btn-solid hidden !px-5 !py-2.5 sm:inline-flex">
              Hablemos
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-piedra-100/20 text-piedra-100 transition-colors hover:border-terra-400 hover:text-terra-300 xl:hidden"
            >
              <span className="sr-only">Menú</span>
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-px w-full bg-current transition-opacity duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[12px] h-px w-full bg-current transition-transform duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[75] transition-all duration-500 xl:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="absolute inset-0 bg-oliva-950/95 backdrop-blur-2xl" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: open ? "url(/media/texture-sm.webp)" : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28">
          <nav aria-label="Menú principal" className="flex flex-col">
            {navLinks.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="group flex items-baseline justify-between border-b border-piedra-100/10 py-3.5"
                style={{
                  animation: open
                    ? `fade-up .6s cubic-bezier(.22,1,.36,1) ${0.06 * i + 0.08}s both`
                    : "none",
                }}
              >
                <span className="display text-[2rem] text-piedra-50 transition-colors group-hover:text-terra-300">
                  {link.label}
                </span>
                <span className="eyebrow text-[0.6rem] text-piedra-400">
                  0{i + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-10">
            <div className="mt-8 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] text-piedra-400">
              <span>Chiclayo · Perú</span>
              <span>© 2026</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
