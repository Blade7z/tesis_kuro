import { useId } from "react";
import { images } from "../data.js";
import { useScrollProgress } from "../hooks.js";

export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.045] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "200px 200px",
      }}
    />
  );
}

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-terra-500/15"
    >
      <div
        className="h-full origin-left bg-terra-500"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function Photo({
  image,
  ratio = "16 / 10",
  className = "",
  imgClassName = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 50vw",
  parallax = false,
  priority = false,
  alt,
}) {
  const img = images[image];
  if (!img) return null;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, backgroundColor: img.color }}
      {...(parallax ? { "data-parallax": "" } : {})}
    >
      <img
        src={img.src}
        srcSet={`${img.srcSm} 900w, ${img.src} ${img.w}w`}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt ?? img.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function Marquee({ items, speed = "38s", className = "" }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="whitespace-nowrap">{item}</span>
          <span
            aria-hidden="true"
            className="mx-6 text-terra-500 md:mx-10"
            style={{ fontSize: "0.55em", verticalAlign: "middle" }}
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`} aria-label={items.join(" · ")}>
      <div className="marquee" style={{ "--speed": speed }}>
        {row}
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {items.map((item, i) => (
            <span key={`dup-${item}-${i}`} className="flex items-center">
              <span className="whitespace-nowrap">{item}</span>
              <span
                className="mx-6 text-terra-500 md:mx-10"
                style={{ fontSize: "0.55em", verticalAlign: "middle" }}
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Seal({ text = "MORPHE STUDIO · MODA · RETAIL · AUDIOVISUAL · " }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 120 120"
      className="spin-seal h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <path
          id={id}
          d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          fill="none"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="23"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.25"
      />
      <path
        d="M60 50 L60 70 M52 56 L60 50 L68 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <text
        fill="currentColor"
        fontSize="6.4"
        letterSpacing="2.2"
        fontFamily="Montserrat, sans-serif"
      >
        <textPath href={`#${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export function SectionLabel({ index, children, tone = "dark" }) {
  return (
    <div
      data-reveal
      className={`eyebrow flex items-center gap-3 ${
        tone === "light" ? "text-oliva-700/70" : "text-piedra-400"
      }`}
    >
      {index && (
        <span className={tone === "light" ? "text-terra-700" : "text-terra-500"}>
          {index}
        </span>
      )}
      <span
        className="h-px w-8"
        style={{
          background:
            tone === "light" ? "rgba(25,45,40,.25)" : "rgba(238,232,220,.25)",
        }}
      />
      <span>{children}</span>
    </div>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plus({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}
