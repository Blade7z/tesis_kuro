import { useEffect, useRef } from "react";
import { dossier, dossierImage, gallery, images } from "../data.js";
import { Arrow, Plus } from "./UI.jsx";
import { useLockBody } from "../hooks.js";

export default function Lightbox({ view, onClose, onNavigate }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const isOpen = Boolean(view);
  useLockBody(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [isOpen, onClose, onNavigate]);

  if (!isOpen) return null;

  const list = view.type === "gallery" ? gallery : dossier;
  const item = list[view.index];
  if (!item) return null;
  const total = list.length;

  const isGallery = view.type === "gallery";
  const img = isGallery ? images[item.image] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isGallery ? `Nota: ${item.title}` : `Lámina ${item.page}: ${item.title}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="lb-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-oliva-950/95 p-3 backdrop-blur-xl sm:p-6 lg:p-8"
    >
      <div
        ref={panelRef}
        className="lightbox-panel relative grid max-h-[94svh] w-full max-w-6xl overflow-y-auto border border-piedra-100/15 bg-oliva-900 shadow-2xl lg:max-h-[88svh] lg:grid-cols-[1.25fr_1fr] lg:overflow-hidden"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-piedra-100/25 bg-oliva-950/70 text-piedra-100 backdrop-blur-md transition-colors hover:border-terra-400 hover:text-terra-300"
          aria-label="Cerrar"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="relative flex min-h-[36svh] items-center justify-center bg-oliva-950 lg:min-h-[70svh]">
          {isGallery ? (
            <img
              src={img.src}
              srcSet={`${img.srcSm} 900w, ${img.src} ${img.w}w`}
              sizes="(max-width: 1024px) 100vw, 60vw"
              width={img.w}
              height={img.h}
              alt={img.alt}
              className="max-h-[52svh] w-full object-contain lg:max-h-[88svh]"
            />
          ) : (
            <img
              src={dossierImage(item.page)}
              alt={`Lámina ${item.page} del manual: ${item.title}`}
              width="1400"
              height="788"
              className="w-full object-contain"
            />
          )}

          <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-piedra-100/20 bg-oliva-950/70 px-3 py-1.5 font-mono text-[0.62rem] text-piedra-200 backdrop-blur-md">
            <span>{String(view.index + 1).padStart(2, "0")}</span>
            <span className="h-px w-4 bg-piedra-100/30" />
            <span>{String(total).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 lg:p-9">
          <div>
            <div className="eyebrow flex items-center gap-3 text-terra-400">
              <span>{isGallery ? item.kicker : `Lámina ${String(item.page).padStart(2, "0")}`}</span>
              <span className="h-px w-6 bg-terra-500/40" />
              <span className="text-piedra-400">{isGallery ? "Archivo visual" : item.kicker}</span>
            </div>
            <h3 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[0.98] text-piedra-50">
              {item.title}
            </h3>

            {isGallery ? (
              <>
                <p className="mt-6 text-[0.9rem] leading-[1.75] text-piedra-300">
                  {item.note}
                </p>
                {item.text && (
                  <blockquote className="mt-6 border-l border-terra-500/60 pl-4 text-sm italic leading-relaxed text-piedra-200">
                    {item.text}
                  </blockquote>
                )}
              </>
            ) : (
              <p className="mt-6 text-[0.9rem] leading-relaxed text-piedra-300">
                Página {item.page} del manual de marca de MORPHE Studio. {item.kicker}.
              </p>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-piedra-100/10 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-piedra-100/20 text-piedra-100 transition-colors hover:border-terra-400 hover:text-terra-300"
                aria-label="Anterior"
              >
                <Arrow className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-piedra-100/20 text-piedra-100 transition-colors hover:border-terra-400 hover:text-terra-300"
                aria-label="Siguiente"
              >
                <Arrow className="h-4 w-4" />
              </button>
            </div>
            <span className="eyebrow text-[0.58rem] text-piedra-500">
              ← → para navegar · Esc para cerrar
            </span>
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-piedra-300 transition-colors hover:text-terra-300"
            >
              Cerrar
              <Plus className="h-3.5 w-3.5 rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
