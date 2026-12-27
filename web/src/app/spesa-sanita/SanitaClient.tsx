"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import Aggiornato from "@/components/Aggiornato";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import ShareFact from "@/components/ShareFact";
import type { Fonte as TFonte } from "@/lib/jsonld";
import {
  COMUNIDADES, COMUNIDADES_TOTAL, ES, ES_FUNCIONES, ES_SCS, ES_SERIE, ES_SUELDOS,
  FAQ_ES, FAQ_IT, FUENTES, IT_PC, IT_SERIE, REGIONI, REGIONI_TOTALE, num,
} from "./dati";

// Tutte le cifre stanno in ./dati.ts, con le fonti e le avvertenze.

function Fonte({ f }: { f: TFonte }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{f.name}</a>;
}

function Titolo({ children, sotto }: { children: ReactNode; sotto?: ReactNode }) {
  return (
    <>
      <h2 className="text-lg md:text-xl font-semibold">{children}</h2>
      {sotto ? <p className="text-sm text-muted mt-1 mb-4">{sotto}</p> : <div className="mb-3" />}
    </>
  );
}

const TH = "px-2 sm:px-3 py-2.5 font-medium";
const TD = "tabular px-2 sm:px-3 py-2.5 text-right whitespace-nowrap";

type Orden = "pc" | "tot" | "pib";
const ORDENES: { k: Orden; label: string }[] = [
  { k: "pc", label: "Por habitante" },
  { k: "tot", label: "En total" },
  { k: "pib", label: "Sobre su PIB" },
];

// Las 17, siempre enteras en el HTML. Los botones solo cambian el orden.
function TablaComunidades() {
  const [orden, setOrden] = useState<Orden>("pc");
  const filas = [...COMUNIDADES].sort((a, b) => b[orden] - a[orden]);
  const col = (k: Orden) => (k === orden ? "font-semibold text-green" : "text-muted");
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-3" role="group" aria-label="Ordenar la tabla">
        {ORDENES.map((o) => (
          <button
            key={o.k}
            type="button"
            aria-pressed={orden === o.k}
            onClick={() => setOrden(o.k)}
            className={`h-11 px-3.5 rounded-full text-sm border transition cursor-pointer ${orden === o.k ? "border-cyan text-fg font-semibold" : "border-[var(--panel-border)] text-muted hover:border-cyan"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Gasto sanitario público por comunidad autónoma en 2024: euros por habitante, millones de euros y porcentaje del PIB</caption>
          <thead>
            <tr className="text-xs text-muted align-bottom">
              <th scope="col" className={`${TH} text-left`}>Comunidad</th>
              <th scope="col" className={`${TH} text-right`} aria-sort={orden === "pc" ? "descending" : undefined}>€ por habitante</th>
              <th scope="col" className={`${TH} text-right`} aria-sort={orden === "tot" ? "descending" : undefined}>Total, M€</th>
              <th scope="col" className={`${TH} text-right`} aria-sort={orden === "pib" ? "descending" : undefined}>% de su PIB</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((c) => (
              <tr key={c.n} className="border-t border-white/5">
                <th scope="row" className="px-2 sm:px-3 py-2.5 font-medium text-left">{c.n}</th>
                <td className={`${TD} ${col("pc")}`}>{num(c.pc)}</td>
                <td className={`${TD} ${col("tot")}`}>{num(c.tot)}</td>
                <td className={`${TD} ${col("pib")}`}>{num(c.pib, 1)}%</td>
              </tr>
            ))}
            <tr className="border-t border-white/20">
              <th scope="row" className="px-2 sm:px-3 py-2.5 font-semibold text-left">Las 17 juntas</th>
              <td className={`${TD} font-semibold text-cyan`}>{num(COMUNIDADES_TOTAL.pc)}</td>
              <td className={`${TD} font-semibold text-cyan`}>{num(COMUNIDADES_TOTAL.tot)}</td>
              <td className={`${TD} font-semibold text-cyan`}>{num(COMUNIDADES_TOTAL.pib, 1)}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

function CuerpoEs() {
  return (
    <>
      <section className="mt-8">
        <Titolo sotto="Busca la tuya. Toca un botón para cambiar el orden.">Gasto sanitario por comunidades autónomas y por habitante (2024)</Titolo>
        <TablaComunidades />
        <p className="text-sm text-muted mt-3">
          ¿Por qué la media de aquí es de {num(COMUNIDADES_TOTAL.pc)} € y la de España de {num(ES.pc)} €? Porque hay una parte que no gastan las comunidades. La ponen el Estado, la Seguridad Social, las mutualidades de funcionarios y los ayuntamientos.
        </p>
        <p className="text-xs text-muted mt-2">Fuente: <Fonte f={FUENTES.egsp} />, tabla 5. M€ = millones de euros.</p>
      </section>

      <section className="mt-6 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">🔎 Quién gasta más depende de cómo lo mires</h2>
        <p className="text-sm text-muted">Mira Andalucía. En total es la segunda que más gasta: {num(14337)} millones. Pero los reparte entre mucha gente, y por habitante es la última.</p>
        <p className="text-sm text-muted mt-2">Con Madrid pasa algo parecido: tercera en total y penúltima por habitante. Y con Extremadura, al revés: gasta poco en total, pero es la que más dedica respecto a su economía, el 8,9% de su PIB.</p>
        <p className="text-sm text-muted mt-2">Entre la primera y la última hay {num(2332 - 1658)} € al año por habitante.</p>
        <ShareFact className="mt-3" lang="es" text={`🏥 Sanidad pública por habitante en 2024: País Vasco ${num(2332)} €, Andalucía ${num(1658)} €. ¿Y tu comunidad? Datos oficiales`} />
      </section>

      <section className="mt-10">
        <Titolo sotto={`Los ${num(ES.total)} millones de 2024, por servicio.`}>¿En qué se va el dinero de la sanidad?</Titolo>
        <ul className="space-y-1.5">
          {ES_FUNCIONES.map((f) => (
            <li key={f.n} className="glass px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium min-w-0">{f.n}</span>
                <span className="tabular font-semibold text-green shrink-0">{num((f.v / ES.total) * 100, 1)}%</span>
              </div>
              <span className="mt-1.5 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full bg-gradient-to-r from-green to-cyan" style={{ width: `${(f.v / ES.total) * 100}%` }} />
              </span>
              <p className="tabular text-xs text-muted mt-1">{num(f.v)} M€</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted mt-3">
          ¿Y los sueldos? Están repartidos dentro de esos servicios. Si los juntas todos, son {num(ES_SUELDOS.v)} millones: el {num(ES_SUELDOS.pct, 1)}% del total. Casi 45 de cada 100 euros.
        </p>
        <p className="text-xs text-muted mt-2">Fuente: <Fonte f={FUENTES.egsp} />, tablas 2 y 3.</p>
      </section>

      <section className="mt-10">
        <Titolo sotto="Se gasta más cada año. Pero la economía ha crecido más deprisa, y por eso baja el porcentaje del PIB.">Cuánto ha subido el gasto en sanidad desde 2020</Titolo>
        <div className="glass overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Gasto sanitario público en España de 2020 a 2024</caption>
            <thead>
              <tr className="text-xs text-muted align-bottom">
                <th scope="col" className={`${TH} text-left`}>Año</th>
                <th scope="col" className={`${TH} text-right`}>Total, M€</th>
                <th scope="col" className={`${TH} text-right`}>€ por habitante</th>
                <th scope="col" className={`${TH} text-right`}>% del PIB</th>
              </tr>
            </thead>
            <tbody>
              {ES_SERIE.map((r) => (
                <tr key={r.y} className="border-t border-white/5">
                  <th scope="row" className="tabular px-2 sm:px-3 py-2.5 font-medium text-left">{r.y}</th>
                  <td className={`${TD} text-muted`}>{num(r.tot)}</td>
                  <td className={`${TD} font-semibold text-green`}>{num(r.pc)}</td>
                  <td className={`${TD} text-muted`}>{num(r.pib, 1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted mt-3">El dato de 2025 todavía no ha salido. El de 2024 es el último oficial.</p>
        <p className="text-xs text-muted mt-2">Fuente: <Fonte f={FUENTES.egsp} />, tabla 1.</p>
      </section>

      <section className="mt-10 glass p-5 border border-amber-400/25">
        <h2 className="text-lg font-semibold mb-2">💸 Y lo que se paga aparte</h2>
        <p className="text-sm text-muted">El dentista, las gafas, el seguro privado. Eso no está en las cifras de arriba.</p>
        <p className="text-sm text-muted mt-2">En 2024 la parte privada fue de {num(ES_SCS.privado)} millones. De cada 100 € que se gastan en sanidad en España, {num(ES_SCS.pctPrivado, 1)} son privados. Y en un año esa parte subió un {num(ES_SCS.sube, 1)}%.</p>
        <p className="text-sm text-muted mt-2">Ojo: este cálculo usa otro método, el que sirve para comparar países. No lo sumes con los {num(ES.total)} millones.</p>
        <p className="text-xs text-muted mt-2">Fuente: <Fonte f={FUENTES.scs} />.</p>
      </section>
    </>
  );
}

function CorpoIt() {
  const max = REGIONI[0].v;
  return (
    <>
      <section className="mt-8">
        <Titolo sotto="Cerca la tua. Milioni di euro spesi nel 2025, dalla cifra più alta alla più bassa.">Spesa sanitaria per regione: la tabella 2025</Titolo>
        <div className="glass overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Spesa sanitaria corrente per regione nel 2025, in milioni di euro</caption>
            <thead>
              <tr className="text-xs text-muted">
                <th scope="col" className={`${TH} text-left`}>Regione</th>
                <th scope="col" className={`${TH} text-right`}>Milioni di €</th>
              </tr>
            </thead>
            <tbody>
              {REGIONI.map((r) => (
                <tr key={r.n} className="border-t border-white/5">
                  <th scope="row" className="px-2 sm:px-3 py-2.5 font-medium text-left w-full">
                    {r.n}
                    <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden" aria-hidden="true">
                      <span className="block h-full rounded-full bg-gradient-to-r from-green to-cyan" style={{ width: `${(r.v / max) * 100}%` }} />
                    </span>
                  </th>
                  <td className={`${TD} font-semibold text-green`}>{num(r.v, 1)}</td>
                </tr>
              ))}
              <tr className="border-t border-white/20">
                <th scope="row" className="px-2 sm:px-3 py-2.5 font-semibold text-left">Italia</th>
                <td className={`${TD} font-semibold text-cyan`}>{num(REGIONI_TOTALE, 1)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted mt-3">In cima ci sono le regioni con più abitanti: è normale. Questa tabella dice quanto si spende in tutto, non quanto si spende a testa.</p>
        <p className="text-sm text-muted mt-2">Il totale è un po&apos; più alto dei {num(IT_SERIE[0].tot / 1000, 1)} miliardi scritti sopra. Non è un errore: qui si contano i bilanci di Asl e ospedali, che seguono altre regole. E i dati del 2025 non sono ancora quelli definitivi.</p>
        <p className="text-xs text-muted mt-2">Fonte: <Fonte f={FUENTES.rgs} />, tabella 1.3.</p>
      </section>

      <section className="mt-10">
        <Titolo sotto="La media di ogni abitante nel 2025, neonati compresi.">Quanto costa la sanità a testa</Titolo>
        <ul className="space-y-1.5">
          {[
            { n: "Pagati con i soldi pubblici", v: IT_PC.pubblico },
            { n: "Pagati di tasca propria", v: IT_PC.famiglie },
            { n: "Pagati da assicurazioni e simili", v: IT_PC.assicurazioni },
          ].map((r) => (
            <li key={r.n} className="glass px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium min-w-0">{r.n}</span>
                <span className="tabular font-semibold text-green shrink-0">{num(r.v)} €</span>
              </div>
              <span className="mt-1.5 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full bg-gradient-to-r from-green to-cyan" style={{ width: `${(r.v / IT_PC.totale) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted mt-3">In tutto fanno {num(IT_PC.totale)} € a testa. Il dentista, gli occhiali, la visita privata: nel 2025 le famiglie ci hanno messo 42,4 miliardi.</p>
        <p className="text-xs text-muted mt-2">Fonte: <Fonte f={FUENTES.istat} />. L&apos;Istat conta in modo un po&apos; diverso dal Ministero: per la parte pubblica ha 140,8 miliardi invece di 141,5.</p>
        <ShareFact className="mt-3" lang="it" text={`🏥 Sanità in Italia nel 2025: ${num(IT_PC.pubblico)} € a testa di soldi pubblici e altri ${num(IT_PC.famiglie)} € di tasca propria. Dati Istat`} />
      </section>

      <section className="mt-10">
        <Titolo sotto="Il 2025 è già speso. Dal 2026 in poi sono previsioni del governo, se le leggi restano quelle di oggi.">Quanto si spenderà fino al 2029</Titolo>
        <div className="glass overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Spesa sanitaria pubblica in Italia dal 2025 al 2029</caption>
            <thead>
              <tr className="text-xs text-muted">
                <th scope="col" className={`${TH} text-left`}>Anno</th>
                <th scope="col" className={`${TH} text-right`}>Miliardi di €</th>
                <th scope="col" className={`${TH} text-right`}>% del PIL</th>
              </tr>
            </thead>
            <tbody>
              {IT_SERIE.map((r, i) => (
                <tr key={r.y} className="border-t border-white/5">
                  <th scope="row" className="px-2 sm:px-3 py-2.5 font-medium text-left"><span className="tabular">{r.y}</span> <span className="text-xs text-muted font-normal">{i === 0 ? "speso" : "previsto"}</span></th>
                  <td className={`${TD} font-semibold text-green`}>{num(r.tot / 1000, 1)}</td>
                  <td className={`${TD} text-muted`}>{num(r.pil, 1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted mt-3">Fonte: <Fonte f={FUENTES.dpfp} />, tavole II.1.1A e II.1.1B.</p>
      </section>
    </>
  );
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const paesi = [
    { k: "es", n: t("🇪🇸 España", "🇪🇸 Spagna"), y: 2024, pc: ES_SCS.pcTotal, pub: ES_SCS.pctPublico },
    { k: "it", n: "🇮🇹 Italia", y: 2025, pc: IT_PC.totale, pub: IT_PC.pctPubblico },
  ];
  if (it) paesi.reverse();

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src={it ? "/photos/italy.jpg" : "/photos/spain.jpg"}
          alt={t("La Gran Vía de Madrid al atardecer", "Il Colosseo a Roma")}
          kicker={t("🏥 Sanidad pública", "🏥 Sanità pubblica")}
          title={t("CUÁNTO GASTA ESPAÑA", "QUANTO SPENDE L'ITALIA")}
          highlight={t("EN SANIDAD AL AÑO", "PER LA SANITÀ")}
          stat={it ? `${num(IT_SERIE[0].tot / 1000, 1)} miliardi €` : `${num(ES.total)} M€`}
          statLabel={t("de dinero público en 2024", "di soldi pubblici nel 2025")}
          accent="#34d399"
          accent2="#22d3ee"
        />
        {it
          ? <Aggiornato locale="it" date="2026-10-02" source="MEF, documento di finanza pubblica" sourceUrl={FUENTES.dpfp.url} />
          : <Aggiornato locale="es" date="2026-05-13" source="Ministerio de Sanidad, cifras de 2024" sourceUrl={FUENTES.egsp.url} />}
      </div>

      <header className="pt-4 space-y-2 text-[15px] md:text-base">
        {it ? (
          <>
            <p>Vai dal medico e non tiri fuori il portafoglio. Ma il conto c&apos;è: circa <strong>{num(IT_PC.pubblico / 12)} € al mese</strong> per ogni abitante, {num(IT_PC.pubblico)} € l&apos;anno.</p>
            <p className="text-muted">In tutto, nel 2025, sono stati spesi {num(IT_SERIE[0].tot / 1000, 1)} miliardi: il {num(IT_SERIE[0].pil, 1)}% del PIL. Per il 2026 il governo ne prevede {num(IT_SERIE[1].tot / 1000, 1)}.</p>
          </>
        ) : (
          <>
            <p>Vas al médico y no sacas la cartera. Pero la cuenta existe: unos <strong>{num(ES.pc / 12)} € al mes</strong> por habitante, {num(ES.pc)} € al año.</p>
            <p className="text-muted">En total, España gastó {num(ES.total)} millones de euros en sanidad pública en 2024: el {num(ES.pib, 1)}% del PIB. ¿Y en tu comunidad?</p>
          </>
        )}
      </header>

      {it ? <CorpoIt /> : <CuerpoEs />}

      <div className="mt-10">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "No pagas al médico cuando vas: lo pagas todo el año con tus impuestos. Ese dinero va a un bote común. De ahí salen hospitales, ambulancias, sueldos y medicinas. Cuando alguien dice «la sanidad es gratis» quiere decir esto: ya está pagada.",
            "Non paghi il medico quando ci vai: lo paghi tutto l'anno con le tasse. Quei soldi finiscono in un salvadanaio comune. Da lì escono ospedali, ambulanze, stipendi e medicine. Quando si dice «la sanità è gratis» si intende questo: è già pagata.",
          )}</p>
        </SimpleExplainer>
      </div>

      <section className="mt-10">
        <Titolo sotto={t(
          "Aquí contamos todo, lo público y lo privado, con el método que se usa para comparar países. Los años son distintos: no es una carrera.",
          "Qui contiamo tutto, pubblico e privato, con il metodo che si usa per confrontare i Paesi. Gli anni sono diversi: non è una gara.",
        )}>{t("España e Italia: cuánto se gasta por persona", "Italia e Spagna: quanto si spende a testa")}</Titolo>
        <div className="grid sm:grid-cols-2 gap-3">
          {paesi.map((p) => (
            <div key={p.k} className="glass p-4">
              <h3 className="text-sm font-semibold">{p.n} <span className="text-muted font-normal">· {p.y}</span></h3>
              <p className="tabular text-2xl font-bold text-green mt-1">{num(p.pc)} €</p>
              <p className="text-sm text-muted">{t(`por habitante. El ${num(p.pub, 1)}% es dinero público.`, `a testa. Il ${num(p.pub, 1)}% sono soldi pubblici.`)}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted mt-3">{t("Fuentes: ", "Fonti: ")}<Fonte f={FUENTES.scs} />, <Fonte f={FUENTES.istat} />.</p>
      </section>

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `🏥 La sanidad pública cuesta ${num(ES.pc)} € al año por habitante en España. Mira cuánto gasta tu comunidad. Datos oficiales`,
        `🏥 La sanità pubblica costa ${num(IT_PC.pubblico)} € l'anno a testa in Italia. Guarda quanto spende la tua regione. Dati ufficiali`,
      )} />

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {(it ? FAQ_IT : FAQ_ES).map((f, i) => (
            <details key={f.q} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/debito-pubblico/" : "/deuda-nacional/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto debe el Estado? →", "Quanto deve lo Stato? →")}
        </Link>
        <Link href={it ? "/stipendi-professioni/" : "/sueldos-profesiones/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Cuánto gana un médico?", "Quanto guadagna un medico?")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function SanitaClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
