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

const chapters = [
  { page: 1, title: "Portada" },
  { page: 3, title: "Concepto" },
  { page: 6, title: "Moodboard" },
  { page: 9, title: "Diseño" },
  { page: 15, title: "Editorial" },
];

const pageNumber = (number) => String(number).padStart(2, "0");
const pageImage = (number) => `${media}/page-${pageNumber(number)}.webp`;

export default function LoopBook() {
  const [view, setView] = useState({ page: 1, direction: 0 });
  const { page, direction } = view;
  const activeChapter = chapters.findLast((chapter) => chapter.page <= page);

  function navigate(target) {
    setView((current) => {
      const next = typeof target === "function" ? target(current.page) : target;
      if (next === current.page || next < 1 || next > pages.length) return current;
      return { page: next, direction: Math.sign(next - current.page) };
    });
  }

  function handleKeys(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      navigate((current) => current + step);
    }
  }

  function preloadNeighbors() {
    for (const neighbor of [page - 1, page + 1]) {
      if (neighbor < 1 || neighbor > pages.length) continue;
      const image = new Image();
      image.fetchPriority = "low";
      image.src = pageImage(neighbor);
    }
  }

  return (
    <article
      id="loop-book"
      aria-labelledby="loop-book-title"
      className="loop-book mt-10 scroll-mt-28 rounded-[1.6rem] border border-piedra-100/15 p-3 sm:p-6 lg:mt-12 lg:p-8"
    >
      <div className="flex flex-col items-start justify-between gap-5 px-2 pb-6 pt-3 sm:flex-row sm:items-end sm:px-1 lg:pb-8">
        <div className="max-w-xl">
          <p className="eyebrow text-terra-300">Loop Book · Verano 2026</p>
          <h3 id="loop-book-title" className="display mt-3 text-[clamp(2.65rem,6vw,5.5rem)] leading-[0.9] text-piedra-50">
            Street <em className="italic-accent">Queen</em>
          </h3>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-piedra-300">
            Una colección de moda urbana que toma forma entre denim intervenido, siluetas oversize y patchwork. Recorre sus referencias, bocetos y fotografías editoriales.
          </p>
        </div>
        <a
          href={`${pdf}#page=${page}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost group shrink-0"
        >
          Abrir PDF <Arrow className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="overflow-hidden rounded-[1rem] border border-piedra-100/15 bg-oliva-950 shadow-2xl">
        <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-5" role="group" aria-label="Pasar páginas" onKeyDown={handleKeys}>
          <div aria-hidden="true" className="min-w-0">
            <p className="font-mono text-xs tabular-nums text-terra-300">{pageNumber(page)} <span className="text-piedra-400">/ {pageNumber(pages.length)}</span></p>
            <p className="mt-1 truncate text-xs text-piedra-200 sm:text-sm">{pages[page - 1]}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Página anterior"
              disabled={page === 1}
              onClick={() => navigate((current) => current - 1)}
              className="group grid size-11 cursor-pointer place-items-center rounded-full border border-piedra-100/25 text-piedra-100 transition-colors enabled:hover:border-terra-300 enabled:hover:text-terra-300 disabled:cursor-default disabled:opacity-35"
            >
              <Arrow className="h-4 w-4 rotate-180 transition-transform group-enabled:group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              aria-label="Página siguiente"
              disabled={page === pages.length}
              onClick={() => navigate((current) => current + 1)}
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-terra-300 px-3.5 text-oliva-950 transition-colors enabled:hover:bg-terra-200 disabled:cursor-default disabled:opacity-35 sm:px-5"
            >
              <span className="hidden text-xs font-semibold sm:inline">Siguiente</span>
              <Arrow className="h-4 w-4 transition-transform group-enabled:group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="h-0.5 bg-piedra-100/15">
          <div
            className="h-full origin-left bg-terra-300 transition-transform duration-500"
            style={{ transform: `scaleX(${page / pages.length})` }}
          />
        </div>
        <div className="relative aspect-video overflow-hidden bg-black">
          <img
            key={page}
            src={pageImage(page)}
            alt={pages[page - 1]}
            width="1440"
            height="810"
            loading={direction === 0 ? "lazy" : "eager"}
            decoding="async"
            onLoad={preloadNeighbors}
            className={`h-full w-full object-contain ${direction === 0 ? "" : "loop-book-page"}`}
            style={{ "--page-offset": direction < 0 ? "-1rem" : "1rem" }}
          />
        </div>
        <p className="sr-only" aria-live="polite">Página {page} de {pages.length}. {pages[page - 1]}.</p>
      </div>

      <div role="group" aria-label="Capítulos del Loop Book" className="mt-4 flex flex-wrap gap-2 lg:mt-5">
        {chapters.map((chapter) => (
          <button
            key={chapter.page}
            type="button"
            onClick={() => navigate(chapter.page)}
            aria-current={activeChapter === chapter ? "true" : undefined}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-piedra-100/15 px-3.5 text-xs font-medium text-piedra-200 transition-colors hover:border-terra-300/70 hover:text-piedra-50 aria-[current=true]:border-terra-300/50 aria-[current=true]:bg-terra-300/12 aria-[current=true]:text-terra-200 sm:px-4"
          >
            <span aria-hidden="true" className="font-mono text-[0.65rem] text-piedra-400">{pageNumber(chapter.page)}</span>
            {chapter.title}
          </button>
        ))}
      </div>
    </article>
  );
}
