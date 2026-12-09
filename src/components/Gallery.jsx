import { gallery, images } from "../data.js";
import { Plus, SectionLabel } from "./UI.jsx";

export default function Gallery({ onOpen }) {
  return (
    <section
      id="archivo"
      className="scroll-mt-24 border-t border-piedra-100/10 bg-oliva-950 py-24 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="05">Archivo visual</SectionLabel>
            <h2
              data-reveal
              className="display mt-6 text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.94] text-piedra-50"
            >
              Nueve imágenes,
              <br />
              una misma <em className="italic-accent">atmósfera</em>.
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p data-reveal style={{ "--d": "120ms" }} className="text-sm leading-relaxed text-piedra-300">
              Una selección del archivo de campaña: fotografía editorial, dirección de arte,
              producto y textura. Cada pieza conserva la luz y la materia del estudio.
            </p>
            <div className="flex items-center gap-3">
              <Plus className="h-4 w-4 text-terra-400" />
              <span className="eyebrow text-piedra-400">
                Haz clic en una imagen para leer su nota
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
          {gallery.map((item, i) => {
            const img = images[item.image];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpen(i)}
                data-reveal="scale"
                style={{ "--d": `${(i % 3) * 90}ms` }}
                className="gallery-card group relative mb-5 block w-full break-inside-avoid overflow-hidden text-left lg:mb-6"
                aria-label={`Abrir nota: ${item.title}`}
              >
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: item.ratio, backgroundColor: img.color }}
                >
                  <img
                    src={img.src}
                    srcSet={`${img.srcSm} 900w, ${img.src} ${img.w}w`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    width={img.w}
                    height={img.h}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-oliva-950/90 via-oliva-950/10 to-oliva-950/20" />

                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
                    <span className="font-mono text-[0.68rem] text-piedra-200/80">
                      {item.index}
                    </span>
                    <span className="card-note inline-flex items-center gap-2 rounded-full border border-piedra-100/25 bg-oliva-950/50 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-piedra-100 backdrop-blur-sm">
                      Leer nota
                      <Plus className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="eyebrow text-[0.56rem] text-terra-300">{item.kicker}</div>
                    <h3 className="display mt-1.5 text-[clamp(1.5rem,2.4vw,2.4rem)] leading-none text-piedra-50">
                      {item.title}
                    </h3>
                    <div className="mt-4 h-px w-0 bg-terra-400 transition-all duration-700 group-hover:w-full" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
