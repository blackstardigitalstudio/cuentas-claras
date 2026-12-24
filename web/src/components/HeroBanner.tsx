import type { ElementType } from "react";

// Hero fotográfico "agresivo": foto real + velo oscuro fuerte + titular ENORME
// en mayúsculas con degradado neón + cifra-shock. Sin hooks (server o client).

// Las fotos de /photos/ tienen una versión de 800 px (`-800.jpg`, ~4-5 veces
// más ligera): el móvil descarga esa y no la de 1600 px.
export const PHOTO_SIZES = "(max-width: 1100px) 100vw, 1100px";
export function photoSrcSet(src: string) {
  if (!/^\/photos\/[a-z-]+\.jpg$/.test(src)) return undefined;
  return `${src.replace(/\.jpg$/, "-800.jpg")} 800w, ${src} 1600w`;
}

// Fotos que ya tienen su copia .avif y .webp (mismas medidas 800/1600) en
// public/photos. Solo estas llevan <source>: si una foto nueva no tiene las
// copias, <picture> no vuelve al jpg cuando falta el avif (sale rota).
// Para añadir una: genera foo.avif, foo.webp, foo-800.avif y foo-800.webp.
const MODERN_PHOTOS = new Set(["italy", "italy-stadium", "justice", "money", "news", "spain", "spain-stadium"]);
export function photoSources(src: string): { type: string; srcSet: string }[] {
  const m = src.match(/^\/photos\/([a-z-]+)\.jpg$/);
  if (!m || !MODERN_PHOTOS.has(m[1])) return [];
  const base = `/photos/${m[1]}`;
  return [
    { type: "image/avif", srcSet: `${base}-800.avif 800w, ${base}.avif 1600w` },
    { type: "image/webp", srcSet: `${base}-800.webp 800w, ${base}.webp 1600w` },
  ];
}

export default function HeroBanner({
  src,
  alt = "",
  kicker,
  title,
  highlight,
  stat,
  statLabel,
  accent = "#22d3ee",
  accent2 = "#a78bfa",
  as: Tag = "p" as ElementType,
  priority = false,
}: {
  src: string;
  alt?: string;
  kicker?: string;
  title: string;
  highlight?: string;
  stat?: string;
  statLabel?: string;
  accent?: string;
  accent2?: string;
  as?: ElementType;
  priority?: boolean;
}) {
  const srcSet = photoSrcSet(src);
  return (
    // Móvil: la altura la decide el texto (figcaption en flujo + altura mínima), así
    // un titular largo nunca se corta. Desde sm: proporción fija y texto encima.
    <figure className="relative w-full sm:aspect-[16/6.5] md:aspect-[24/7] overflow-hidden rounded-2xl border border-[var(--panel-border)]">
      <picture>
        {photoSources(src).map((s) => (
          <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={PHOTO_SIZES} />
        ))}
        <img src={src} srcSet={srcSet} sizes={srcSet ? PHOTO_SIZES : undefined} width={1600} height={900} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      {/* velos: oscuro a la izquierda (legibilidad) + subida desde abajo + tinte neón */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#05070f] via-[#05070f]/75 to-[#05070f]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/20 to-transparent" />
      <div className="absolute inset-0 mix-blend-overlay opacity-40" style={{ background: `radial-gradient(80% 90% at 0% 100%, ${accent}, transparent 60%)` }} />
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${accent}, ${accent2}, transparent)` }} />

      <figcaption className="relative min-h-[13.5rem] sm:min-h-0 sm:absolute sm:inset-0 flex flex-col justify-end p-5 pt-8 sm:p-7 md:p-9 max-w-[92%]">
        {kicker && (
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] mb-2.5" style={{ color: accent }}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-70 motion-safe:animate-ping" style={{ background: accent }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: accent }} />
            </span>
            {kicker}
          </span>
        )}
        <Tag className="font-black uppercase leading-[0.92] tracking-tight text-[26px] sm:text-4xl md:text-5xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)] text-white">
          {title}
          {highlight && (
            <>
              {" "}
              <span style={{ backgroundImage: `linear-gradient(90deg, ${accent}, ${accent2})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{highlight}</span>
            </>
          )}
        </Tag>
        {stat && (
          <div className="mt-3 flex items-baseline gap-x-2 gap-y-1 flex-wrap">
            <span className="tabular font-black text-3xl sm:text-5xl leading-none whitespace-nowrap" style={{ color: accent }}>{stat}</span>
            {statLabel && <span className="text-xs sm:text-sm text-white/75 font-medium">{statLabel}</span>}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
