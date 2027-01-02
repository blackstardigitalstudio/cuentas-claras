"use client";

import Link from "next/link";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import Aggiornato from "@/components/Aggiornato";
import type { Blocco, Domanda } from "@/lib/domanda";

// Una pagina = una domanda della gente + la risposta con tabelle e fonti.
// I testi NON stanno qui: arrivano già nella lingua giusta dal dati.ts della pagina
// (src/lib/domanda.tsx spiega la forma). Così JSON-LD e pagina sono lo stesso testo.

const BORDO = { cyan: "border-cyan/25", amber: "border-amber-400/25", rose: "border-rose-400/25", violet: "border-violet-400/25" };

function Fonti({ b, it }: { b: Blocco; it: boolean }) {
  if (!b.fonti?.length) return null;
  return (
    <p className="text-xs text-muted mt-3">
      {b.fonti.length > 1 ? (it ? "Fonti: " : "Fuentes: ") : it ? "Fonte: " : "Fuente: "}
      {b.fonti.map((f, i) => (
        <span key={f.url}>
          {i > 0 && " · "}
          <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{f.name}</a>
        </span>
      ))}
      .
    </p>
  );
}

function Sezione({ b, it }: { b: Blocco; it: boolean }) {
  const scheda = b.tono ? `mt-8 glass p-5 border ${BORDO[b.tono]}` : "mt-10";
  return (
    <section className={scheda}>
      <h2 className={b.tono ? "text-lg font-semibold mb-2" : "text-lg md:text-xl font-semibold"}>{b.titolo}</h2>
      {b.sotto && <p className="text-xs text-cyan/70 mt-1 mb-4">{b.sotto}</p>}
      {b.tabella && (
        <div className="glass overflow-x-auto" tabIndex={0} role="region" aria-label={b.titolo}>
          <table className="w-full text-[13px] sm:text-sm">
            <thead>
              <tr className="text-left text-xs text-muted align-bottom">
                {b.tabella.testa.map((h, i) => (
                  <th key={h} scope="col" className={`px-2 sm:px-3 py-2.5 font-medium first:pl-3 last:pr-3 ${i ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.tabella.righe.map((r) => (
                <tr key={r[0]} className="border-t border-white/5">
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-2 pl-3 sm:px-3 py-2.5 font-medium text-left">{c}</th>
                    ) : (
                      <td key={i} className={`px-2 sm:px-3 last:pr-3 py-2.5 text-right ${/^\d/.test(c) ? "tabular tracking-tight" : ""} ${i === r.length - 1 ? "font-semibold text-emerald-300" : "text-muted"}`}>{c}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {b.testi?.map((p) => (
        <p key={p} className="text-sm text-muted mt-3">{p}</p>
      ))}
      {b.punti && (
        <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
          {b.punti.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
      <Fonti b={b} it={it} />
      {b.link && (
        <Link href={b.link.href} className="mt-4 px-5 py-2.5 min-h-[44px] rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-flex items-center">
          {b.link.t} →
        </Link>
      )}
    </section>
  );
}

export default function PaginaDomanda({ d }: { d: Domanda }) {
  const it = d.lang === "it";
  return (
    <LocaleProvider force={d.lang}>
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        <SiteNav />
        <div className="mt-6">
          <HeroBanner
            priority
            as="h1"
            src={d.hero.foto}
            alt={d.hero.alt}
            kicker={d.hero.kicker}
            title={d.hero.title}
            highlight={d.hero.highlight}
            stat={d.hero.stat}
            statLabel={d.hero.statLabel}
            accent="#34d399"
            accent2="#22d3ee"
          />
        </div>

        <header className="pt-4">
          <Aggiornato date={d.dato.data} source={d.dato.fonte.name} sourceUrl={d.dato.fonte.url} locale={d.lang} />
          {/* La risposta diretta va in alto: è quella che citano Google e le IA. */}
          <p className="text-base md:text-lg max-w-2xl mt-2">{d.risposta}</p>
        </header>

        <div className="mt-5" data-claro="explainer">
          <SimpleExplainer title={it ? "In parole semplici" : "En cristiano"} by={it ? "te lo spiega Claro" : "te lo explica Claro"}>
            {d.spiega.map((p) => <p key={p}>{p}</p>)}
          </SimpleExplainer>
        </div>

        {d.blocchi.map((b) => <Sezione key={b.titolo} b={b} it={it} />)}

        <ShareBar className="mt-8" lang={d.lang} text={d.condividi} />

        {/* FAQ: stesso testo del JSON-LD */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">{it ? "Domande frequenti" : "Preguntas frecuentes"}</h2>
          <div className="space-y-2.5">
            {d.faq.map((f, i) => (
              <details key={f.q} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
                <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
                <p className="text-sm text-muted mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="mt-10 flex flex-wrap gap-3">
          {d.altre.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-5 py-2.5 min-h-[44px] rounded-full font-medium transition inline-flex items-center ${
                i === 0
                  ? "text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110"
                  : "border border-[var(--panel-border)] hover:border-cyan"
              }`}
            >
              {l.t}
            </Link>
          ))}
        </nav>

        <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
          <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
        </footer>
      </main>
    </LocaleProvider>
  );
}
