"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";
import type { CountryCode } from "@/lib/data";
// Indice minimo delle città (nome, slug, paese) generato in prebuild da
// scripts/city-index.ts: così il buscador non si porta dietro tutto lib/data.
import CITY_INDEX from "@/data/city-index.json";
import { CLUBS, CLUB_PAGE_SLUGS } from "@/data/futbol";
import { TAGLIE_ES, TAGLIE_IT } from "@/data/fasce-sindaci";

// `num`: para las páginas por tamaño (alcalde de 10.000 habitantes), así se
// encuentran también escribiendo solo el número («10000» o «10.000»).
type Entry = { label: string; sub: string; href: string; num?: number };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// 10000 → «10.000» (a mano: toLocaleString no agrupa igual en todos los navegadores).
const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// «10.000», «10 000», «10,000» → «10000». Vacío si la búsqueda no es solo un número.
const onlyDigits = (s: string) => {
  const d = s.replace(/[\s.,']/g, "");
  return /^\d+$/.test(d) ? d : "";
};
// Primer número que aparece en la búsqueda («getafe 180000» → 180000).
const firstNumber = (s: string) => {
  const m = s.replace(/(\d)[.\s,'](?=\d{3}\b)/g, "$1").match(/\d+/);
  return m ? Number(m[0]) : null;
};
const nearest = (list: number[], n: number) => list.reduce((best, x) => (Math.abs(x - n) < Math.abs(best - n) ? x : best), list[0]);

const sizeHref = (locale: "es" | "it", n: number) =>
  locale === "it" ? `/stipendio-sindaco/${n}-abitanti/` : `/sueldo-alcalde/${n}-habitantes/`;

// Índice de búsqueda: ciudades reales + clubes + secciones. Se construye una vez.
function buildIndex(locale: "es" | "it"): Entry[] {
  const out: Entry[] = [];
  const seen = new Set<string>();
  for (const r of CITY_INDEX as { name: string; slug: string; pais: CountryCode }[]) {
    const p = r.pais;
    const href = `/${p}/${r.slug}/`;
    if (seen.has(href)) continue;
    seen.add(href);
    out.push({ label: r.name, sub: p === "es" ? (locale === "it" ? "Città · Spagna" : "Ciudad · España") : (locale === "it" ? "Città · Italia" : "Ciudad · Italia"), href });
  }
  for (const s of CLUB_PAGE_SLUGS) out.push({ label: CLUBS[s].name, sub: locale === "it" ? "Club · calcio" : "Club · fútbol", href: `/futbol/${s}/` });
  const secLabel = locale === "it" ? "Sezione" : "Sección";
  const sections: Entry[] = (locale === "it"
    ? [
        ["Stipendi dei sindaci", "/stipendi-sindaci/"],
        ["Quanto guadagna un politico", "/stipendi-politici/"],
        ["Quanto guadagna un deputato (stipendio, diaria)", "/quanto-guadagna-un-deputato/"],
        ["Quanto guadagna un senatore in Spagna", "/quanto-guadagna-un-senatore-in-spagna/"],
        ["Quanto guadagna un ministro", "/quanto-guadagna-un-ministro/"],
        ["Quanto costano le elezioni", "/quanto-costano-le-elezioni/"],
        ["Quanto guadagna un presidente di Regione", "/quanto-guadagna-un-presidente-di-regione/"],
        ["Vitalizi e pensione dei parlamentari", "/pensione-parlamentari-vitalizi/"],
        ["Quanto prende uno scrutatore (seggio, presidente di seggio)", "/quanto-prende-uno-scrutatore/"],
        ["Chi non paga il bollo auto 2027 (80 kW)", "/chi-non-paga-il-bollo-auto/"],
        ["Assegno di inclusione 2027 (importi, costo)", "/assegno-di-inclusione/"],
        ["Stipendio insegnanti 2027 (maestra, professore, ATA)", "/stipendio-insegnante/"],
        ["Stipendio infermieri 2027", "/stipendio-infermiere/"],
        ["Quanti dipendenti pubblici ci sono (statali)", "/quanti-dipendenti-pubblici-in-italia/"],
        ["Quanto costa un detenuto (carcere)", "/quanto-costa-un-detenuto/"],
        ["Stipendio carabiniere e poliziotto 2027", "/quanto-guadagna-un-carabiniere/"],
        ["Quanto costa il Carnevale (carnevali storici)", "/quanto-costa-il-carnevale/"],
        ["2 per mille ai partiti (finanziamento pubblico)", "/due-per-mille-partiti/"],
        ["Aumento pensioni 2027 (rivalutazione, pensione minima 2027)", "/aumento-pensioni-2027/"],
        ["Quanto prende un pensionato (pensione media, assegno sociale)", "/quanto-prende-un-pensionato/"],
        ["Spesa per le pensioni", "/spesa-pensioni/"],
        ["Debito pubblico", "/debito-pubblico/"],
        ["La spesa dei comuni", "/spesa-comuni/"],
        ["Debito dei comuni spagnoli", "/deuda-municipios/"],
        ["Classifica di spesa", "/ranking/"],
        ["I record dei soldi pubblici", "/record-soldi-pubblici/"],
        ["I soldi del calcio", "/calcio/"],
        ["Scandali e notizie", "/scandali-soldi-pubblici/"],
        ["Bufale sui soldi pubblici", "/bufale-soldi-pubblici/"],
        ["Confronta due comuni", "/confronta/"],
        ["Come lavoriamo: metodologia, fonti, da dove vengono i dati", "/come-lavoriamo/"],
      ]
    : [
        ["Sueldos de alcaldes", "/sueldos-alcaldes/"],
        ["Cuánto cobra un político", "/sueldos-politicos/"],
        ["Cuánto cobra un senador", "/cuanto-cobra-un-senador/"],
        ["Cuánto gana un diputado o parlamentario", "/cuanto-gana-un-diputado/"],
        ["Cuánto cobra un ministro", "/cuanto-cobra-un-ministro/"],
        ["Cuánto cobra un partido por voto", "/cuanto-cobra-un-partido-por-voto/"],
        ["Cuánto cobra un presidente autonómico", "/cuanto-cobra-un-presidente-autonomico/"],
        ["Cuánto cobra un expresidente del Gobierno (paga vitalicia)", "/cuanto-cobra-un-expresidente/"],
        ["Cuánto se cobra en una mesa electoral", "/cuanto-cobra-una-mesa-electoral/"],
        ["Impuesto de circulación 2027 (IVTM, quién no paga)", "/quien-no-paga-impuesto-circulacion/"],
        ["Ingreso mínimo vital 2027 (IMV)", "/ingreso-minimo-vital/"],
        ["Sueldo de un profesor o maestro", "/sueldo-profesor/"],
        ["Sueldo de una enfermera", "/sueldo-enfermera/"],
        ["Cuántos funcionarios hay en España", "/cuantos-funcionarios-hay-en-espana/"],
        ["Cuánto cuesta un preso (cárcel)", "/cuanto-cuesta-un-preso/"],
        ["Sueldo de guardia civil y policía 2027", "/sueldo-policia-guardia-civil/"],
        ["Cuánto cuesta el Carnaval", "/cuanto-cuesta-el-carnaval/"],
        ["Subvenciones a partidos políticos", "/subvenciones-partidos-politicos/"],
        ["Subida pensiones 2027 (pensión mínima 2027)", "/subida-pensiones-2027/"],
        ["Cuánto cobra un jubilado (pensión media de jubilación)", "/cuanto-cobra-un-jubilado/"],
        ["Gasto en pensiones", "/gasto-pensiones/"],
        ["Deuda nacional", "/deuda-nacional/"],
        ["Deuda de los municipios", "/deuda-municipios/"],
        ["Ranking de gasto", "/ranking/"],
        ["Los récords del dinero público", "/records/"],
        ["El dinero del fútbol", "/futbol/"],
        ["Escándalos y noticias", "/escandalos/"],
        ["Comparar dos ciudades", "/comparar/"],
        ["Metodología: fuentes, de dónde salen los datos", "/metodologia/"],
      ]
  ).map(([label, href]) => ({ label, sub: secLabel, href }));
  // Páginas por tamaño del municipio: la gente busca «sueldo alcalde 10.000 habitantes».
  const sizes: Entry[] = (locale === "it" ? TAGLIE_IT : TAGLIE_ES).map((n) => ({
    label: locale === "it" ? `Sindaco ${miles(n)} abitanti` : `Alcalde ${miles(n)} habitantes`,
    sub: locale === "it" ? "Stipendio per dimensione" : "Sueldo por tamaño",
    href: sizeHref(locale, n),
    num: n,
  }));
  return [...sections, ...out, ...sizes];
}

// Ciudades "populares" que se muestran nada más pinchar (sin escribir), para que
// el usuario vea al instante dónde pulsar y pueda elegir de un vistazo.
const POPULAR_SLUGS = ["madrid", "barcelona", "valencia", "sevilla", "roma", "milano", "napoli", "torino"];

export default function SiteSearch() {
  const { locale } = useLocale();
  const it = locale === "it";
  const router = useRouter();
  const index = useMemo(() => buildIndex(locale), [locale]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  // true solo si el usuario se movió con las flechas: con la caja vacía, Intro no
  // debe llevarte a Madrid por sorpresa.
  const [moved, setMoved] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sugerencias por defecto (al pinchar sin escribir): ciudades populares.
  const defaults = useMemo(() => {
    const byHref = (suffix: string) => index.find((e) => e.href.endsWith(`/${suffix}/`) && (e.href.startsWith("/es/") || e.href.startsWith("/it/")));
    const cities = POPULAR_SLUGS.map((s) => byHref(s)).filter(Boolean) as Entry[];
    return cities.slice(0, 6);
  }, [index]);

  const query = q.trim();
  const results = useMemo(() => {
    const nq = norm(query);
    if (nq.length < 2) return [];
    const digits = onlyDigits(query);
    const scored = index
      .map((e) => {
        if (digits && e.num !== undefined) {
          const s = String(e.num);
          if (s === digits) return { e, score: 0 };
          if (s.startsWith(digits)) return { e, score: 1 };
        }
        const nl = norm(e.label);
        if (!nl.includes(nq)) return null;
        return { e, score: nl.startsWith(nq) ? 0 : 1 };
      })
      .filter(Boolean) as { e: Entry; score: number }[];
    scored.sort((a, b) => a.score - b.score || a.e.label.length - b.e.label.length);
    return scored.slice(0, 8).map((s) => s.e);
  }, [query, index]);

  // Lo que se muestra: resultados si hay búsqueda; las populares SOLO con la caja vacía.
  const showingDefaults = query === "";
  const showing = showingDefaults ? defaults : results;
  // Escribió algo (2+ letras) y no lo tenemos: lo decimos claro, sin llevarle a otra ciudad.
  const noMatch = query.length >= 2 && results.length === 0;

  // Sin resultados: el sueldo del alcalde por tamaño (si escribió un número, el
  // tramo más cercano) y la deuda / el gasto de los municipios.
  const fallback = useMemo(() => {
    if (!noMatch) return [];
    const n = firstNumber(query);
    const sizesList = it ? TAGLIE_IT : TAGLIE_ES;
    const sizeLink = n
      ? { label: it ? `Stipendio del sindaco in un comune di ${miles(nearest(sizesList, n))} abitanti` : `Sueldo del alcalde en un municipio de ${miles(nearest(sizesList, n))} habitantes`, href: sizeHref(locale, nearest(sizesList, n)) }
      : { label: it ? "Quanto prende il sindaco, comune per numero di abitanti" : "Cuánto cobra el alcalde, según los habitantes", href: it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/" };
    const otherLink = it
      ? { label: "Quanto spendono i comuni italiani", href: "/spesa-comuni/" }
      : { label: "Cuánto deben los ayuntamientos", href: "/deuda-municipios/" };
    return [sizeLink, otherLink];
  }, [noMatch, query, it, locale]);

  const go = (href: string) => {
    setOpen(false);
    setQ("");
    router.push(href);
  };

  // Intro y «Buscar» hacen lo mismo: abrir el resultado elegido, nunca uno al azar.
  const submit = () => {
    if (showingDefaults) {
      if (moved && defaults[active]) go(defaults[active].href);
      else { setOpen(true); inputRef.current?.focus(); }
      return;
    }
    if (results[active]) { go(results[active].href); return; }
    // Sin resultados (o 1 sola letra): no navegamos, enseñamos el aviso.
    setOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={boxRef} className="relative w-full max-w-xl mx-auto text-left" onBlur={(e) => { if (!boxRef.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <div className="flex items-center gap-2 glass pl-4 pr-1.5 py-1.5 focus-within:border-cyan border-2 border-[var(--panel-border)] transition cursor-text" onClick={() => inputRef.current?.focus()}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan shrink-0" aria-hidden="true">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
        </svg>
        <input
          ref={inputRef}
          data-claro="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); setMoved(false); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setMoved(true); setActive((a) => Math.min(a + 1, Math.max(showing.length - 1, 0))); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setMoved(true); setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter") { e.preventDefault(); submit(); }
            else if (e.key === "Escape") setOpen(false);
          }}
          placeholder={it ? "Scrivi qui la tua città…" : "Escribe aquí tu ciudad…"}
          className="flex-1 min-w-0 bg-transparent outline-none text-fg placeholder:text-muted text-base py-2"
          aria-label={it ? "Cerca la tua città" : "Busca tu ciudad"}
          enterKeyHint="search"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 h-11 px-4 rounded-full text-sm font-semibold text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition"
        >
          {it ? "Cerca" : "Buscar"}
        </button>
      </div>
      {open && noMatch && (
        <div className="absolute z-50 mt-2 w-full glass px-4 py-3.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]" style={{ background: "var(--bg-2)" }} role="status">
          <p className="text-sm text-fg">
            {it ? `Non abbiamo ancora i conti di “${query}”.` : `Aún no tenemos las cuentas de “${query}”.`}
          </p>
          <p className="text-xs text-muted mt-1">{it ? "Intanto puoi guardare:" : "Mientras tanto, puedes mirar:"}</p>
          <ul className="mt-1.5 -mx-2">
            {fallback.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => go(l.href)} className="flex items-center justify-between gap-3 px-2 py-3 text-sm text-cyan hover:text-fg transition rounded-lg">
                  <span>{l.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {open && !noMatch && showing.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full glass overflow-hidden py-1 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]" style={{ background: "var(--bg-2)" }}>
          {showingDefaults && (
            <li className="px-4 pt-1.5 pb-1 text-xs uppercase tracking-widest text-cyan/80 font-semibold">
              {it ? "Città popolari — o scrivi il nome" : "Ciudades populares — o escribe el nombre"}
            </li>
          )}
          {showing.map((r, i) => (
            <li key={r.href}>
              <Link
                href={r.href}
                onClick={() => go(r.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex items-center justify-between gap-3 px-4 py-3 text-sm transition ${i === active ? "bg-[rgba(120,160,255,0.12)] text-fg" : "text-muted hover:text-fg"}`}
              >
                <span className="font-medium">{r.label}</span>
                <span className="text-xs text-muted shrink-0">{r.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
