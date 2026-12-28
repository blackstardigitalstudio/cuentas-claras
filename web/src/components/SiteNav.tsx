"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import LangSwitch from "./LangSwitch";
import dynamic from "next/dynamic";
import { useLocale } from "@/i18n/LocaleProvider";

// El buscador se carga solo al abrir el menú móvil: así las ~1300 fichas de
// ciudad no descargan su índice en la primera carga.
const SiteSearch = dynamic(() => import("./SiteSearch"), { ssr: false });

// Barra superior fija. Resalta la página en la que estás (más fácil orientarse).
// En el móvil (bajo sm) las secciones van en un panel «Menú» con el buscador
// arriba: buscar otra ciudad = 1 toque + escribir + 1 toque.
// `hideLang`: en las fichas de ciudad no hay versión en el otro idioma, así que
// el botón ES/IT solo traduciría el menú y confundiría.
export default function SiteNav({ hideLang = false }: { hideLang?: boolean } = {}) {
  const { m, locale } = useLocale();
  const it = locale === "it";
  const pathname = usePathname() || "/";
  const base = "px-2.5 py-1.5 rounded-full transition whitespace-nowrap";

  // El panel recuerda en qué página se abrió: si cambias de página, se cierra
  // solo (sin efecto que haga setState).
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const close = () => setOpenAt(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenAt(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Cada idioma apunta a SU página (las italianas tienen URL propia).
  // Las secciones se muestran según el ancho de la CABECERA, no de la pantalla: en las
  // páginas estrechas (max-w-3xl) el menú tapaba el botón de idioma en el ordenador.
  const items: { href: string; label: ReactNode; show: string; anchor?: boolean; menu?: boolean; wide?: boolean }[] = [
    { href: "/#explorar", label: m.nav.map, show: "hidden @min-[592px]:inline-block", anchor: true, menu: true },
    { href: "/ranking", label: it ? "Classifica" : "Ranking", show: "hidden @min-[592px]:inline-block", menu: true },
    { href: it ? "/record-soldi-pubblici" : "/records", label: <>🏆 {it ? "Record" : "Récords"}</>, show: "hidden @min-[976px]:inline-block", menu: !it },
    { href: it ? "/stipendi-sindaci" : "/sueldos-alcaldes", label: it ? "Stipendi" : "Sueldos", show: "hidden @min-[860px]:inline-block", menu: true },
    { href: it ? "/debito-pubblico" : "/deuda-municipios", label: it ? "Debito" : "Deuda", show: "hidden @min-[860px]:inline-block", menu: true },
    { href: "/spesa-comuni", label: it ? "Spesa comuni" : "Gasto Italia", show: "hidden @min-[976px]:inline-block", menu: it },
    { href: "/#noticias", label: m.nav.news, show: "hidden @min-[592px]:inline-block", anchor: true },
    { href: it ? "/bufale-soldi-pubblici" : "/bulos", label: it ? "Bufale" : "Bulos", show: "hidden @min-[592px]:inline-block" },
    { href: it ? "/calcio" : "/futbol", label: <>⚽ {it ? "Calcio" : "Fútbol"}</>, show: "hidden @min-[592px]:inline-block", menu: true },
    { href: it ? "/gioco-soldi-pubblici" : "/juego-dinero-publico", label: it ? "Gioco" : "Juego", show: "hidden @min-[1100px]:inline-block", menu: true, wide: true },
  ];
  const scoopHref = it ? "/scandali-soldi-pubblici" : "/escandalos";
  const isActive = (href: string) => !href.startsWith("/#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="@container sticky top-0 z-40 -mx-4 sm:-mx-6 px-3 sm:px-6 py-2 sm:py-3 backdrop-blur-md bg-[rgba(5,7,15,0.72)] border-b border-[var(--panel-border)]">
      <div className="flex items-center justify-between gap-1.5 sm:gap-3">
        <Link href="/" className="neon-text font-semibold tracking-tight shrink-0 py-2 text-[15px] sm:text-base">
          Cuentas Claras
        </Link>
        <nav className="flex items-center gap-1 sm:gap-1.5 text-sm min-w-0">
          {items.map((x) => {
            const active = isActive(x.href);
            const cls = `${x.show} ${base} ${active ? "text-fg bg-[rgba(120,160,255,0.14)] font-medium" : "text-muted hover:text-fg"}`;
            return x.anchor ? (
              <a key={x.href} href={x.href} className={cls}>{x.label}</a>
            ) : (
              <Link key={x.href} href={x.href} className={cls} aria-current={active ? "page" : undefined}>{x.label}</Link>
            );
          })}
          {/* Bajo 370 px no cabe: el botón de escándalos pasa dentro del menú. */}
          <Link
            href={scoopHref}
            aria-current={isActive(scoopHref) ? "page" : undefined}
            className="hidden min-[370px]:inline-flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[44px] sm:min-h-0 sm:py-1.5 rounded-full font-medium whitespace-nowrap text-[#ff7a7a] border border-[rgba(255,107,107,0.45)] bg-[rgba(255,107,107,0.1)] hover:bg-[rgba(255,107,107,0.18)] transition"
          >
            <span className="relative hidden sm:flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#ff5252] opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff5252]" />
            </span>
            {m.nav.scoop}
          </Link>
          <button
            type="button"
            onClick={() => setOpenAt(menuOpen ? null : pathname)}
            aria-expanded={menuOpen}
            aria-controls="cc-mobile-menu"
            aria-label={it ? "Menu" : "Menú"}
            className="@min-[592px]:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[var(--panel-border)] text-fg hover:border-cyan transition"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </nav>
        {!hideLang && <LangSwitch />}
      </div>

      {menuOpen && (
        <>
          {/* Toque fuera = cerrar. (Absolute y no fixed: el blur de la cabecera
              hace de contenedor para los hijos fixed.) */}
          <div className="@min-[592px]:hidden absolute left-0 right-0 top-full h-[100dvh] bg-[rgba(5,7,15,0.6)]" onClick={close} aria-hidden="true" />
          <div id="cc-mobile-menu" className="@min-[592px]:hidden absolute left-0 right-0 top-full px-4 pt-4 pb-5 bg-[#070b18] border-b border-[var(--panel-border)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
            <SiteSearch />
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {items.filter((x) => x.menu).map((x) => {
                const active = isActive(x.href);
                const cls = `flex items-center min-h-[48px] px-4 rounded-xl border transition ${active ? "border-cyan text-fg bg-[rgba(120,160,255,0.14)] font-medium" : "border-[var(--panel-border)] text-fg/90 hover:border-cyan"}`;
                return (
                  <li key={x.href} className={x.wide ? "col-span-2" : undefined}>
                    {x.anchor ? (
                      <a href={x.href} onClick={close} className={cls}>{x.label}</a>
                    ) : (
                      <Link href={x.href} onClick={close} className={cls} aria-current={active ? "page" : undefined}>{x.label}</Link>
                    )}
                  </li>
                );
              })}
              <li className="col-span-2 min-[370px]:hidden">
                <Link href={scoopHref} onClick={close} className="flex items-center gap-2 min-h-[48px] px-4 rounded-xl font-medium text-[#ff7a7a] border border-[rgba(255,107,107,0.45)] bg-[rgba(255,107,107,0.1)]">
                  <span className="inline-flex rounded-full h-1.5 w-1.5 bg-[#ff5252]" aria-hidden="true" />
                  {m.nav.scoop}
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}
