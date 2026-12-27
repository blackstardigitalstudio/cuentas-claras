import type { Metadata } from "next";
import Link from "next/link";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import Aggiornato from "@/components/Aggiornato";
import ShareBar from "@/components/ShareBar";
import { articleLd, type Fonte } from "@/lib/jsonld";
import { ROMA,
  CITTA, DATA_CONTROLLO, DESCRIZIONE, ESEMPIO, FAQ, FONTI_C, FONTI_LD, GETTONE, MASSIMI_CITTA, RIGHE, TITOLO, eur2,
} from "./dati";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL_IT = `${SITE}/quanto-guadagna-un-consigliere-comunale/`;
const URL_ES = `${SITE}/cuanto-cobra-un-concejal/`;

// Dic 2026: 780 impressioni, 2 clic, posizione 8,1. La pagina non dava nessuna cifra ufficiale.
// Ora c'è la tabella per abitanti, e il titolo usa le parole della ricerca («al mese») senza
// dare già la risposta. Cifre, fonti e FAQ stanno in ./dati.ts.
export const metadata: Metadata = {
  title: TITOLO,
  description: DESCRIZIONE,
  keywords: [
    "quanto guadagna un consigliere comunale",
    "quanto guadagna un consigliere comunale al mese",
    "gettone di presenza consigliere comunale 2026",
    "stipendio consigliere comunale 10.000 abitanti",
    "quanto guadagna un consigliere comunale in un piccolo comune",
  ],
  alternates: { canonical: URL_IT, languages: { "es-ES": URL_ES, "it-IT": URL_IT } },
  openGraph: {
    title: TITOLO,
    description: DESCRIZIONE,
    url: URL_IT,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto guadagna un consigliere comunale" }],
  },
  twitter: { card: "summary_large_image", title: TITOLO, description: DESCRIZIONE, images: ["/og.png"] },
};

const artLd = articleLd({
  headline: TITOLO,
  description: DESCRIZIONE,
  lang: "it",
  url: URL_IT,
  source: FONTI_LD,
  about: "Gettone di presenza dei consiglieri comunali",
  dateModified: DATA_CONTROLLO,
});
const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Quanto guadagna un consigliere comunale", item: URL_IT },
  ],
};

function FonteLink({ f, label }: { f: Fonte; label?: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label ?? f.name}</a>;
}

const CAPOLUOGHI = [
  { t: "Capoluogo di provincia fino a 100.000 abitanti", v: MASSIMI_CITTA.capPiccolo },
  { t: "Capoluogo di regione, o di provincia oltre 100.000 abitanti", v: MASSIMI_CITTA.capGrande },
  { t: "Città metropolitana (Roma esclusa)", v: MASSIMI_CITTA.metropoli },
];

export default function ConsiglierePage() {
  const h2 = "text-lg md:text-xl font-semibold mb-3";
  const secondario = "px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block";
  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LocaleProvider force="it">
        <SiteNav />
        <article className="pt-8">
          <HeroBanner priority as="h1" src="/photos/money.jpg" alt="Monete da euro" kicker="🇮🇹 Comune per comune" title="QUANTO GUADAGNA UN" highlight="CONSIGLIERE COMUNALE AL MESE?" accent="#a5b4fc" accent2="#22d3ee" />
          <Aggiornato date="2026-11-30" source="Città di Torino, gettoni di novembre 2026" sourceUrl={FONTI_C.torino.url} locale="it" />
          <p className="text-sm md:text-base text-muted mt-3">
            È sera e in municipio c&apos;è consiglio. Il consigliere entra, firma e resta fino alla fine. In un paese di 5.000
            abitanti quella serata vale <span className="text-fg/90">{eur2(GETTONE.finoA10000)} lordi</span>: più o meno una pizza e una birra.
          </p>
          <p className="text-sm md:text-base text-muted mt-2">
            Si chiama gettone di presenza. Niente seduta, niente gettone. Funziona così quasi ovunque: Roma fa eccezione, e più sotto la trovi.
          </p>

          <section className="mt-8">
            <h2 className={h2}>Gettone di presenza dei consiglieri comunali: quanto vale nel 2026</h2>
            <p className="text-sm text-muted mb-3">Cerca la riga con gli abitanti del tuo comune. Se è un capoluogo, guarda anche il riquadro sotto la tabella. Sono importi lordi.</p>
            <div className="glass overflow-x-auto">
              <table className="w-full text-[13px] sm:text-sm">
                <caption className="sr-only">Gettone a seduta e massimo al mese dei consiglieri comunali, per numero di abitanti</caption>
                <thead>
                  <tr className="text-left text-xs text-muted align-bottom">
                    <th scope="col" className="px-2.5 sm:px-4 py-2.5 font-medium">Abitanti</th>
                    <th scope="col" className="px-2.5 sm:px-4 py-2.5 font-medium text-right">A seduta</th>
                    <th scope="col" className="px-2.5 sm:px-4 py-2.5 font-medium text-right">Massimo al mese</th>
                  </tr>
                </thead>
                <tbody>
                  {RIGHE.map((r) => (
                    <tr key={r.ab} className="border-t border-white/5">
                      <th scope="row" className="px-2.5 sm:px-4 py-2.5 font-medium text-left">{r.ab}</th>
                      <td className="tabular px-2.5 sm:px-4 py-2.5 text-right font-semibold text-cyan whitespace-nowrap">{eur2(r.gettone)}</td>
                      <td className="tabular px-2.5 sm:px-4 py-2.5 text-right text-muted">
                        {r.massimi.map((m, i) => (
                          <span key={m} className="block whitespace-nowrap">{i > 0 ? "o " : ""}{eur2(m)}{r.nota && i === r.massimi.length - 1 ? " *" : ""}</span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="glass p-4 mt-3">
              <h3 className="font-semibold text-sm">* Il tuo comune è un capoluogo? Il massimo cambia</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {CAPOLUOGHI.map((c) => (
                  <li key={c.t} className="flex items-baseline justify-between gap-3">
                    <span className="text-muted">{c.t}</span>
                    <span className="tabular font-medium shrink-0">{eur2(c.v)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted mt-2">Cambia anche il gettone: un capoluogo di provincia piccolo ha quello delle città fino a 250.000 abitanti, {eur2(GETTONE.finoA250000)}.</p>
            </div>

            <p className="text-sm text-muted mt-3">
              Roma fa eccezione: lì non c&apos;è il gettone, ma una cifra al mese: quella piena è di {eur2(ROMA.pieno)}.
            </p>
            <p className="text-sm text-muted mt-2">
              Il massimo lo calcoliamo noi. La legge dice che in un mese un consigliere non può superare un quarto di quello che
              può prendere al massimo il suo sindaco. Il conto vale nelle regioni a statuto ordinario. Per Sicilia, Sardegna,
              Friuli-Venezia Giulia, Trentino-Alto Adige e Valle d&apos;Aosta non abbiamo verificato le regole.
            </p>
            <p className="text-sm text-muted mt-2">
              Il tuo comune può pagare un gettone diverso, se lo pagava già il 25 giugno 2008. Da allora gli aumenti sono bloccati.
            </p>
            <p className="text-xs text-muted mt-3">
              Fonti: <FonteLink f={FONTI_C.camera} />, <FonteLink f={FONTI_C.dm119} />, <FonteLink f={FONTI_C.tuel82} />, <FonteLink f={FONTI_C.indennita} />, <FonteLink f={FONTI_C.corteLazio} />.
            </p>
          </section>

          <section className="mt-10">
            <h2 className={h2}>E in un piccolo comune, quanto fa al mese?</h2>
            <p className="text-sm text-muted mb-3">Facciamo due conti. Il numero di sedute è un esempio nostro: ogni comune ha il suo calendario.</p>
            <ul className="space-y-3">
              {[
                { t: "Fino a 1.000 abitanti", d: `${ESEMPIO.mille.sedute} sedute da ${eur2(GETTONE.finoA1000)}`, v: ESEMPIO.mille.totale },
                { t: "Da 1.001 a 10.000 abitanti", d: `${ESEMPIO.diecimila.sedute} sedute da ${eur2(GETTONE.finoA10000)}`, v: ESEMPIO.diecimila.totale },
                { t: "Da 10.001 a 30.000 abitanti", d: `${ESEMPIO.sopraDiecimila.sedute} sedute da ${eur2(GETTONE.finoA30000)}`, v: ESEMPIO.sopraDiecimila.totale },
              ].map((e) => (
                <li key={e.t} className="glass p-4 flex items-baseline justify-between gap-3">
                  <span>
                    <span className="block font-medium text-sm">{e.t}</span>
                    <span className="block text-sm text-muted mt-0.5">{e.d}</span>
                  </span>
                  <span className="tabular font-semibold text-cyan shrink-0">{eur2(e.v)}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted mt-3">
              E il massimo? In un comune da 10.000 abitanti è {eur2(ESEMPIO.massimoDiecimila)}. Per arrivarci servirebbero {ESEMPIO.sedutePerIlMassimo} sedute
              in un mese: due al giorno, domeniche comprese. Nei paesi, insomma, quel massimo resta sulla carta.
            </p>
          </section>

          <section className="mt-10">
            <h2 className={h2}>Roma, Milano, Napoli, Torino: quanto prende un consigliere</h2>
            <p className="text-sm text-muted mb-3">Per Roma e Torino abbiamo letto i pagamenti pubblicati dal Comune. Per le altre ti diciamo cosa prevede la legge. Tutto lordo.</p>
            <ul className="space-y-3">
              {CITTA.map((c) => (
                <li key={c.nome} className="glass p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-semibold">{c.nome}</h3>
                    <p className="text-right">
                      <span className="tabular font-semibold text-cyan whitespace-nowrap">{c.cifra}</span>
                      <span className="block text-xs text-muted">{c.sotto}</span>
                    </p>
                  </div>
                  <p className="text-sm text-muted mt-2">{c.testo}</p>
                  {c.fonte && <p className="text-xs text-muted mt-1.5">Fonte: <FonteLink f={c.fonte} />.</p>}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 glass p-5 border border-violet-400/25">
            <h2 className="text-lg font-semibold mb-2">A Roma non c&apos;è il gettone</h2>
            <p className="text-sm text-muted">
              Da giugno 2023 l&apos;Assemblea capitolina, cioè il consiglio comunale di Roma, non paga più a gettone. La cifra piena è di {eur2(ROMA.pieno)} lordi al mese.
              Nei documenti del Comune qualche mese è più basso, e alcuni consiglieri hanno la metà: il motivo, lì, non è scritto.
            </p>
            <p className="text-xs text-muted mt-2">Fonti: <FonteLink f={FONTI_C.roma2024} />, <FonteLink f={FONTI_C.roma2025} />.</p>
          </section>

          <section className="mt-6 glass p-5 border border-cyan/25">
            <h2 className="text-lg font-semibold mb-2">È vero che i consiglieri hanno avuto l&apos;aumento?</h2>
            <p className="text-sm text-muted">
              Il gettone no, il massimo sì. Una legge di fine 2021 ha alzato lo stipendio dei sindaci. Il massimo dei consiglieri è un
              quarto di quello, quindi è salito anche lui. Ma la singola seduta vale come prima.
            </p>
            <p className="text-sm text-muted mt-2">
              Anzi, c&apos;è un taglio che quasi nessuno conosce. Dal 2006 il gettone è ridotto del 10%. A gennaio 2025 la Corte dei conti
              ha detto che il taglio vale ancora. A Siracusa i consiglieri devono restituire quello che hanno preso in più.
            </p>
            <p className="text-xs text-muted mt-2">Fonti: <FonteLink f={FONTI_C.corteConti} />, <FonteLink f={FONTI_C.siracusa} />.</p>
          </section>

          <ShareBar className="mt-8" lang="it" text={`Una sera in consiglio comunale, in un paese di 5.000 abitanti, vale ${eur2(GETTONE.finoA10000)} lordi. Guarda quanto vale nel tuo comune`} />

          <section className="mt-10">
            <h2 className={h2}>E quanto prende il tuo sindaco?</h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/stipendi-sindaci/" className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
                Vedi gli stipendi dei sindaci →
              </Link>
              <Link href="/stipendio-sindaco/10000-abitanti/" className={secondario}>Sindaco con 10.000 abitanti</Link>
              <Link href="/stipendi-politici/" className={secondario}>Stipendi dei politici</Link>
              <Link href="/" className={secondario}>Cerca il tuo comune</Link>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-lg font-semibold mb-3">Domande frequenti</h2>
            <div className="space-y-2.5">
              {FAQ.map((f, i) => (
                <details key={f.q} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
                  <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
                  <p className="text-sm text-muted mt-2">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="text-xs text-muted mt-3">Cifre controllate il 27/12/2026.</p>
          </section>

          <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
            <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
          </footer>
        </article>
      </LocaleProvider>
    </main>
  );
}
