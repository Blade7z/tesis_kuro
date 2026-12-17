import { useState } from "react";
import { Arrow } from "./UI.jsx";

const media = "/media/loop-book";
const pdf = `${media}/street-queen-loop-book.pdf`;
const pages = [
  "Portada de la colección Street Queen",
  "Retrato editorial en las escaleras",
  "Introducción a la colección",
  "Inspiración visual",
  "Verano 2026",
  "Moodboard",
  "Musa de la colección",
  "Perfil Street Queen",
  "Ilustraciones de la colección",
  "Diseños y prendas de la colección",
  "Vistas de los conjuntos",
  "Conjuntos de mezclilla y patchwork",
  "Vistas frontal y posterior de los conjuntos",
  "Detalles del conjunto Eternal Queen",
  "Editorial fotográfico, primera serie",
  "Editorial fotográfico, segunda serie",
  "Editorial fotográfico, tercera serie",
  "Editorial fotográfico, cuarta serie",
  "Editorial fotográfico, quinta serie",
  "Retrato de cierre Street Queen",
  "Última página",
];

export default function LoopBook() {
  const [page, setPage] = useState(1);
  const image = `${media}/page-${String(page).padStart(2, "0")}.webp`;

  return (
    <article id="loop-book" aria-labelledby="loop-book-title" className="mt-10 scroll-mt-28 overflow-hidden border border-piedra-100/15 bg-oliva-900 lg:mt-12">
      <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)] lg:items-start">
        <div className="p-6 sm:p-8 lg:col-start-2 lg:row-start-1 lg:p-9">
          <p className="eyebrow text-terra-300">Loop Book · Verano 2026</p>
          <h3 id="loop-book-title" className="display mt-4 text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[0.92] text-piedra-50">
            Street <em className="italic-accent">Queen</em>
          </h3>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-piedra-300">
            Una colección de moda urbana que toma forma entre denim intervenido, siluetas oversize y patchwork. Recorre sus referencias, bocetos y fotografías editoriales.
          </p>
          <a
            href={`${pdf}#page=${page}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost mt-6"
          >
            Abrir PDF completo <Arrow className="h-4 w-4" />
          </a>
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-piedra-100/15">
          <img
            src={image}
            alt={pages[page - 1]}
            width="1440"
            height="810"
            loading="lazy"
            decoding="async"
            className="aspect-video w-full bg-black object-contain"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-piedra-100/15 p-3 sm:px-5">
            <label className="flex min-w-0 items-center gap-2 text-xs text-piedra-200">
              Página
              <select
                value={page}
                onChange={(event) => setPage(Number(event.target.value))}
                className="border border-piedra-100/25 bg-oliva-950 px-2 py-2.5 text-sm text-piedra-100"
              >
                {pages.map((title, index) => (
                  <option key={title} value={index + 1}>{index + 1}</option>
                ))}
              </select>
              <span>de {pages.length}</span>
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Página anterior"
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
                className="grid size-11 place-items-center rounded-full border border-piedra-100/25 text-piedra-100 enabled:hover:border-terra-300 enabled:hover:text-terra-300 disabled:opacity-35"
              >
                <Arrow className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Página siguiente"
                disabled={page === pages.length}
                onClick={() => setPage((current) => current + 1)}
                className="grid size-11 place-items-center rounded-full border border-piedra-100/25 text-piedra-100 enabled:hover:border-terra-300 enabled:hover:text-terra-300 disabled:opacity-35"
              >
                <Arrow className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">Página {page} de {pages.length}. {pages[page - 1]}.</p>
        </div>
      </div>
    </article>
  );
}
