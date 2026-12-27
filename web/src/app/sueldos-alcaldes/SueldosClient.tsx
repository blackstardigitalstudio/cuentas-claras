"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import TituloPestana from "@/components/TituloPestana";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import { COUNTRIES, slugify } from "@/lib/data";
import { formatEuro } from "@/lib/format";
import ranks from "@/data/rankings-es.json";
import { buildFaqs } from "./faq";
import { FUENTE_ES, FUENTE_EUSKADI, TAGLIE_ES, TOPE_ANNO, TRAMOS_ES, nEu } from "@/data/fasce-sindaci";

const esSlugs = new Set(Object.values(COUNTRIES.es.regions).filter((r) => !r.isSample).map((r) => r.slug));

// Tope legal por habitantes: una sola fuente, TRAMOS_ES (fasce-sindaci.ts).
// OJO: es el techo legal, NO lo que se cobra de verdad (ver el contraste abajo).
const TOPES = TRAMOS_ES.filter((x) => x.tope !== null)
  .map((x) => ({ hab: (x.label.charAt(0).toUpperCase() + x.label.slice(1)).replace(" habitantes", ""), max: x.tope as number }))
  .reverse();

function CityName({ name }: { name: string }) {
  return <span className="font-medium">{name}</span>;
}

// Toda la fila es el enlace (un blanco grande para el dedo), si la ciudad tiene ficha.
function Row({ name, children }: { name: string; children: React.ReactNode }) {
  const slug = slugify(name);
  const cls = "glass flex items-center gap-3 px-3 py-3";
  if (esSlugs.has(slug)) return <Link href={`/es/${slug}/`} className={`${cls} hover:border-cyan hover:text-cyan transition`}>{children}</Link>;
  return <div className={cls}>{children}</div>;
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const top = ranks.topSalaries;
  const max = top[0].amount;
  const nf = (n: number) => n.toLocaleString(it ? "it" : "es");

  const faqs = buildFaqs(it);

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={it ? "Moneta da 2 euro" : "Moneda de 2 euros"}
          kicker={it ? `🇪🇸 Spagna · stipendi ufficiali · ${ranks.year}` : `🇪🇸 España · sueldos oficiales · ${ranks.year}`}
          title={it ? "QUANTO GUADAGNA UN SINDACO" : "¿CUÁNTO COBRA UN ALCALDE"}
          highlight={it ? "IN SPAGNA?" : "EN ESPAÑA?"}
          stat={formatEuro(top[0].amount)}
          statLabel={it ? "il sindaco più pagato (Madrid)" : "el que más cobra (Madrid)"}
          accent="#a5b4fc"
          accent2="#22d3ee"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {it
            ? "Quanto guadagna un sindaco in Spagna? Ecco chi prende di più, con dati ufficiali."
            : "¿Cuánto cobra un alcalde en España? Estos son los que más cobran, con datos oficiales."}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer
          title={it ? "In parole semplici" : "En cristiano"}
          by={it ? "te lo spiega Claro" : "te lo explica Claro"}
          moreLabel={it ? "Spiegamelo un po' meglio" : "Explícamelo un poco mejor"}
          more={
            it ? (
              <p>Nei paesi piccoli molti sindaci prendono poco o nulla (lavorano senza incarico esclusivo). Nelle grandi città lo stipendio è più alto. È un dato ufficiale, comunicato all&apos;ISPA del Ministero delle Finanze spagnolo.</p>
            ) : (
              <p>En los pueblos pequeños muchos alcaldes cobran poco o nada: siguen con su trabajo de siempre y solo les pagan por ir a los plenos. En las grandes ciudades sí es un sueldo completo. Son datos oficiales, los que cada ayuntamiento declara al Ministerio de Hacienda.</p>
            )
          }
        >
          <p>{it
            ? "Il sindaco è pagato per gestire il comune. Alcuni prendono molto, altri poco, altri niente: dipende dalla grandezza del paese."
            : "El alcalde cobra por llevar el ayuntamiento. Unos cobran mucho, otros poco y otros nada: depende del tamaño del pueblo."}</p>
        </SimpleExplainer>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { v: formatEuro(ranks.topSalaries[0].amount), l: it ? `Massimo (${ranks.topSalaries[0].name})` : `Máximo (${ranks.topSalaries[0].name})`, c: "#a5b4fc" },
          { v: formatEuro(ranks.salaryAvg), l: it ? "Media dichiarata" : "Media declarada", c: "#22d3ee" },
          { v: nf(ranks.salaryZero), l: it ? "Sindaci che prendono 0 €" : "Alcaldes que cobran 0 €", c: "#f472b6" },
        ].map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-lg md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-xs text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold mb-4">{it ? `I ${top.length} sindaci più pagati` : `Los ${top.length} alcaldes que más cobran`}</h2>
        <ol className="space-y-1.5">
          {top.map((s, i) => (
            <li key={`${s.name}-${i}`}>
              <Row name={s.name}>
                <span className="tabular text-sm text-muted w-7 shrink-0 text-right">{i + 1}</span>
                <span className="flex-1 min-w-0">
                  <span className="block truncate"><CityName name={s.name} /></span>
                  <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <span className="block h-full rounded-full bg-gradient-to-r from-cyan to-violet" style={{ width: `${Math.max(6, (s.amount / max) * 100)}%` }} />
                  </span>
                  {s.prov && <span className="text-xs text-muted">{s.prov}{s.dedic ? ` · ${s.dedic}` : ""}</span>}
                </span>
                <span className="tabular text-sm font-semibold text-[#a5b4fc] shrink-0">{formatEuro(s.amount)}</span>
              </Row>
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted mt-3">
          {it ? "Fonte: " : "Fuente: "}
          <a href={ranks.salarySource.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{ranks.salarySource.name}</a>
        </p>
      </section>

      {/* Tope legal por habitantes: es LA búsqueda ("cuánto cobra el alcalde de un
          pueblo de 500 habitantes"). Va junto al contraste con lo que se cobra
          de verdad, si no da una idea falsa. */}
      <section className="mt-12">
        <h2 className="text-lg md:text-xl font-semibold">
          📊 {it ? "Quanto può guadagnare, secondo gli abitanti" : "Cuánto puede cobrar, según los habitantes"}
        </h2>
        <p className="text-xs text-cyan/80 mb-4">
          {it
            ? `Il massimo che la legge permette dal 1° gennaio ${TOPE_ANNO}. Non è quello che prende: è il tetto di legge in quasi tutta la Spagna.`
            : `El máximo que permite la ley desde el 1 de enero de ${TOPE_ANNO}. No es lo que cobra: es el techo legal en casi toda España.`}
        </p>
        <ol className="space-y-1.5">
          {TOPES.map((t2) => (
            <li key={t2.hab} className="glass flex items-center gap-3 px-3 py-2.5">
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-medium">{t2.hab} {it ? "abitanti" : "habitantes"}</span>
                <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full bg-gradient-to-r from-cyan to-violet" style={{ width: `${(t2.max / TOPES[0].max) * 100}%` }} />
                </span>
              </span>
              <span className="tabular text-sm font-semibold text-[#a5b4fc] shrink-0">{formatEuro(Math.round(t2.max))}</span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted mt-3">
          {it
            ? "Nei comuni sotto i 1.000 abitanti il sindaco non può avere l'incarico esclusivo: al massimo parziale, con tetti più bassi."
            : "En municipios de menos de 1.000 habitantes el alcalde no puede tener dedicación exclusiva: como mucho parcial, con topes más bajos."}{" "}
          {it ? "Fonte: " : "Fuente: "}<a href={FUENTE_ES.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{FUENTE_ES.name}</a>.
          {" "}{it ? "Nei Paesi Baschi i tetti li fissano gli enti dei singoli territori: per questo lì ci sono sindaci sopra questa tabella" : "En el País Vasco los topes los fijan los órganos forales de cada territorio: por eso allí hay alcaldes por encima de esta tabla"}{" ("}<a href={FUENTE_EUSKADI.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">BOE</a>).
        </p>

        {/* Atajo por tamaño: la gente no busca "cuánto cobra un alcalde", busca
            "de un pueblo de 500 habitantes". Cada ficha lleva a la página que
            responde justo a eso, con el tope Y la mediana real. */}
        <div className="mt-6">
          <p className="text-sm font-medium mb-1">
            {it ? "Quanti abitanti ha il tuo comune?" : "¿Cuántos habitantes tiene tu pueblo?"}
          </p>
          <p className="text-xs text-cyan/80 mb-3">
            {it
              ? "Scegli la dimensione: ti diciamo il tetto di legge e quanto prendono davvero i sindaci di quella taglia."
              : "Elige el tamaño: te decimos el tope legal y lo que cobran de verdad los alcaldes de ese tamaño."}
          </p>
          <div className="flex flex-wrap gap-2">
            {TAGLIE_ES.map((t2) => (
              <Link
                key={t2}
                href={`/sueldo-alcalde/${t2}-habitantes/`}
                className="inline-flex items-center px-3.5 py-2.5 min-h-[44px] rounded-full text-sm border border-[var(--panel-border)] text-muted hover:text-fg hover:border-cyan transition"
              >
                {nEu(t2)} {it ? "abitanti" : "habitantes"}
              </Link>
            ))}
          </div>
        </div>

        <div className="glass p-4 mt-3 border border-amber-400/25">
          <p className="text-sm text-amber-200/90">
            ⚠️ {it
              ? `Attenzione a non confondersi: questo è il tetto, non la realtà. La media vera è ${formatEuro(ranks.salaryAvg)} all'anno e ${nf(ranks.salaryZero)} sindaci su ${nf(ranks.salaryReporting)} — uno su tre — prendono 0 €.`
              : `Cuidado con confundirlo: esto es el techo, no la realidad. La media de verdad es ${formatEuro(ranks.salaryAvg)} al año y ${nf(ranks.salaryZero)} alcaldes de ${nf(ranks.salaryReporting)} — uno de cada tres — cobran 0 €.`}
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold mb-3">{it ? "Domande frequenti" : "Preguntas frecuentes"}</h2>
        <div className="space-y-2.5">
          {faqs.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href="/deuda-municipios/" className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {it ? "Vedi il debito dei comuni →" : "Ver la deuda de los municipios →"}
        </Link>
        <Link href="/" className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {it ? "Mappa interattiva" : "Mapa interactivo"}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function SueldosClient({ titulo }: { titulo: { es: string; it: string } }) {
  return (
    <LocaleProvider>
      <TituloPestana {...titulo} />
      <Inner />
    </LocaleProvider>
  );
}
