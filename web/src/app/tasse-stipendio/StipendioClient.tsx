"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import { FAQ_ES, FAQ_IT } from "./faq";
import ShareFact from "@/components/ShareFact";
import { FONTI } from "@/lib/jsonld";

// Dati UFFICIALI OCSE — rapporto "Taxing Wages 2026" (dati dell'anno 2025), lavoratore single
// senza figli con salario medio. Il "cuneo fiscale" è la quota del COSTO DEL
// LAVORO che finisce allo Stato (imposte + contributi di azienda e lavoratore).
const CUNEO = [
  { flag: "🇧🇪", nameEs: "Bélgica", nameIt: "Belgio", v: 52.5 },
  { flag: "🇩🇪", nameEs: "Alemania", nameIt: "Germania", v: 49.3 },
  { flag: "🇫🇷", nameEs: "Francia", nameIt: "Francia", v: 47.2 },
  { flag: "🇦🇹", nameEs: "Austria", nameIt: "Austria", v: 47.1 },
  { flag: "🇮🇹", nameEs: "Italia", nameIt: "Italia", v: 45.8, mine: true },
  { flag: "🇪🇸", nameEs: "España", nameIt: "Spagna", v: 41.4, mine: true },
  { flag: "🌍", nameEs: "Media OCDE", nameIt: "Media OCSE", v: 35.1, avg: true },
];
// Spagna 2025: come si divide quel 41,4% (OCSE). Mostra la parte "invisibile".
const ES_SPLIT = [
  { esL: "Cotizaciones que paga la EMPRESA", itL: "Contributi che paga l'AZIENDA", v: 23.4, hidden: true },
  { esL: "IRPF (el que ves en la nómina)", itL: "IRPF (quello che vedi in busta paga)", v: 13.1, hidden: false },
  { esL: "Cotizaciones que pagas TÚ", itL: "Contributi che paghi TU", v: 5.0, hidden: false },
];
// Scaglioni IRPEF 2027: il 33% arriva fino a 55.000 € (50.000 nel 2026), SOLO per il 2027.
// Legge 242/2026, art. 1 c. 29, letta in Gazzetta il 2/01/2027. Nel 2028, senza una legge nuova, si torna a 50.000.
const IRPEF = [
  { r: "Fino a 28.000 €", a: 23 },
  { r: "Da 28.001 a 55.000 €", a: 33 },
  { r: "Oltre 55.000 €", a: 43 },
];

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const max = CUNEO[0].v;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={t("Monedas de euro", "Monete da un euro")}
          kicker={t("💼 Impuestos sobre el sueldo · datos OCDE", "💼 Tasse sullo stipendio · dati OCSE")}
          title={t("TU SUELDO:", "IL TUO STIPENDIO:")}
          highlight={t("¿CUÁNTO SE QUEDA EL ESTADO?", "QUANTO SE NE PRENDE LO STATO?")}
          stat={t("41,4%", "45,8%")}
          statLabel={t("de lo que cuestas a tu empresa", "di quello che costi alla tua azienda")}
          accent="#f43f5e"
          accent2="#fbbf24"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "Miras la nómina y ves lo que te quitan. Pero la mayor parte no aparece ahí: se paga antes, y nunca la ves. Aquí está la cuenta completa.",
            "Guardi la busta paga e vedi quello che ti tolgono. Ma la parte più grossa lì non c'è: si paga prima, e non la vedi mai. Qui c'è il conto completo.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Tu empresa no gasta en ti lo que pone en tu contrato: gasta bastante más. Antes de llegar a tu «bruto» ya ha pagado unas cotizaciones que tú no ves en ninguna parte. Luego, de ese bruto, te descuentan tus cotizaciones y el IRPF. Lo que sobra es lo que te llega.",
            "La tua azienda non spende per te quello che c'è scritto nel contratto: spende parecchio di più. Prima ancora di arrivare al tuo «lordo» ha già pagato dei contributi che tu non vedi da nessuna parte. Poi, da quel lordo, ti tolgono i tuoi contributi e l'IRPEF. Quello che avanza è quello che ti arriva.",
          )}</p>
          <p>{t(
            "Sumando todo, en España el Estado se queda con el 41,4% de lo que costáis a la empresa. En Italia, el 45,8%.",
            "Sommando tutto, in Italia lo Stato si prende il 45,8% di quello che costi all'azienda. In Spagna il 41,4%.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* Il confronto internazionale */}
      <section className="mt-8">
        <h2 className="text-lg md:text-xl font-semibold">📊 {t("Cuánto se queda el Estado, país por país", "Quanto se ne prende lo Stato, Paese per Paese")}</h2>
        <p className="text-[11px] text-cyan/70 mb-4">
          {t(
            "Porcentaje del coste laboral que va a impuestos y cotizaciones. Trabajador soltero sin hijos con salario medio, 2025.",
            "Percentuale del costo del lavoro che va in tasse e contributi. Lavoratore single senza figli con stipendio medio, 2025.",
          )}
        </p>
        <ol className="space-y-1.5">
          {CUNEO.map((c) => (
            <li key={c.nameEs} className={`glass flex items-center gap-3 px-3 py-2.5 ${c.mine ? "border-cyan/30" : ""}`}>
              <span className="text-base shrink-0">{c.flag}</span>
              <span className="flex-1 min-w-0">
                <span className={`block truncate text-sm ${c.mine ? "font-semibold" : c.avg ? "italic text-muted" : "font-medium"}`}>
                  {it ? c.nameIt : c.nameEs}
                </span>
                <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full" style={{ width: `${(c.v / max) * 100}%`, background: c.avg ? "#64748b" : c.mine ? "linear-gradient(90deg,#f43f5e,#fbbf24)" : "#475569" }} />
                </span>
              </span>
              <span className={`tabular text-sm font-semibold shrink-0 ${c.mine ? "text-[#fbbf24]" : "text-muted"}`}>
                {c.v.toLocaleString(it ? "it" : "es", { minimumFractionDigits: 1 })}%
              </span>
            </li>
          ))}
        </ol>
        <p className="text-[11px] text-muted mt-3">
          {t("Fuente: ", "Fonte: ")}<a href={FONTI.ocse.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("OCDE · Taxing Wages 2026 (datos 2025)", "OCSE · Taxing Wages 2026 (dati 2025)")}</a>{t(". Italia es el quinto país de la OCDE con más carga.", ". L'Italia è il quinto Paese OCSE per carico fiscale sul lavoro.")}
        </p>
      </section>

      {/* La parte invisibile */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">🫥 {t("La parte que nunca ves", "La parte che non vedi mai")}</h2>
        <p className="text-[11px] text-cyan/70 mb-4">{t("Cómo se reparte ese 41,4% en España (OCDE, 2025). La suma da 41,5 por el redondeo.", "Come si divide quel 41,4% in Spagna (OCSE, 2025). La somma fa 41,5 per gli arrotondamenti.")}</p>
        <div className="space-y-2">
          {ES_SPLIT.map((r) => (
            <div key={r.esL} className="glass px-3 py-2.5 flex items-center gap-3">
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-medium">{it ? r.itL : r.esL}</span>
                <span className="mt-1 block h-2 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full" style={{ width: `${(r.v / 23.4) * 100}%`, background: r.hidden ? "#f43f5e" : "#fbbf24" }} />
                </span>
                {r.hidden && (
                  <span className="text-[10px] text-[#f43f5e]">{t("no aparece en tu nómina", "in busta paga non c'è")}</span>
                )}
              </span>
              <span className="tabular text-sm font-semibold shrink-0" style={{ color: r.hidden ? "#f43f5e" : "#fbbf24" }}>{r.v.toLocaleString(it ? "it" : "es", { minimumFractionDigits: 1 })}%</span>
            </div>
          ))}
        </div>
        <div className="glass p-4 mt-3 border border-[#f43f5e]/25">
          <p className="text-sm">
            {t(
              "Fíjate: la parte más grande — el 23,4% — la paga la empresa antes de que tú veas nada. Por eso mucha gente cree que le quitan menos de lo que realmente se paga por su trabajo.",
              "Guarda bene: la fetta più grossa — il 23,4% — la paga l'azienda prima che tu veda qualcosa. Ecco perché in tanti credono che gli tolgano meno di quanto in realtà si paga sul loro lavoro.",
            )}
          </p>
          <ShareFact
            className="mt-2"
            lang={it ? "it" : "es"}
            text={t(
              "💼 En España el Estado se queda con el 41,4% de lo que cuestas a tu empresa. Y la parte más grande (23,4%) la paga la empresa: en tu nómina no aparece. 👀 Datos OCDE",
              "💼 In Italia lo Stato si prende il 45,8% di quello che costi alla tua azienda. E la fetta più grossa la paga l'azienda: in busta paga non la vedi. 👀 Dati OCSE",
            )}
          />
        </div>
      </section>

      {/* Scaglioni IRPEF — solo versione italiana, è la tabella che si cerca */}
      {it && (
        <section className="mt-10">
          <h2 className="text-lg md:text-xl font-semibold">🇮🇹 Gli scaglioni IRPEF 2027</h2>
          <p className="text-[11px] text-cyan/70 mb-4">L&apos;aliquota non si applica a tutto lo stipendio: sale solo sulla parte che supera ogni soglia.</p>
          <ol className="space-y-1.5">
            {IRPEF.map((s) => (
              <li key={s.r} className="glass flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="text-sm font-medium">{s.r}</span>
                <span className="tabular text-sm font-semibold text-[#fbbf24]">{s.a}%</span>
              </li>
            ))}
          </ol>
          <p className="text-[11px] text-muted mt-3">
            Attenzione all&apos;errore più comune: se guadagni 30.000 € non paghi il 33% su tutto. Paghi il 23% sui primi
            28.000 e il 33% solo sui 2.000 che restano. Fonte:{" "}
            <a href={FONTI.manovra2027.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">legge 242/2026, art. 1, comma 29</a>.
          </p>
          <div className="glass p-4 mt-4 border border-cyan/25">
            <h3 className="text-sm font-semibold">Cosa cambia nel 2027, e per chi</h3>
            <p className="text-sm text-muted mt-1">
              Il 33% adesso arriva fino a 55.000 €. Nel 2026 si fermava a 50.000. Se il reddito su cui paghi le tasse sta sotto
              i 50.000 € non ti cambia niente. Sopra, risparmi 10 € ogni 100 € in più, fino a un massimo di{" "}
              <b className="text-fg">500 € l&apos;anno</b> da 55.000 € in su (calcolo nostro).
            </p>
            <p className="text-sm text-muted mt-2">
              Il dettaglio che sfugge: la legge lo dice solo per il 2027. Nel 2028, senza una legge nuova, si torna a 50.000.
            </p>
          </div>
        </section>
      )}

      <div className="mt-8 glass p-4 border border-amber-400/25">
        <p className="text-xs text-amber-200/90">
          ⚠️ {t(
            "Por qué no te damos «el neto de 1.500 € brutos»: depende de tu situación (deducciones, hijos, comunidad, tramos autonómicos). Cualquier cifra exacta sería mentira para casi todo el mundo. Lo que sí es cierto y comparable es el porcentaje de arriba.",
            "Perché non ti diamo «il netto di 1.500 € lordi»: dipende dalla tua situazione (detrazioni, figli, addizionali regionali e comunali). Una cifra secca sarebbe sbagliata per quasi tutti. Quello che invece è certo e confrontabile è la percentuale qui sopra.",
          )}
        </p>
      </div>

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        "💼 De lo que cuestas a tu empresa, el Estado se queda el 41,4% en España y el 45,8% en Italia (media OCDE: 35,1%). Y la mayor parte no aparece en tu nómina. 👀",
        "💼 Di quello che costi alla tua azienda, lo Stato si prende il 45,8% in Italia e il 41,4% in Spagna (media OCSE: 35,1%). E la parte più grossa in busta paga non la vedi. 👀",
      )} />

      {/* FAQ dalle domande PAA reali */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {(it ? FAQ_IT : FAQ_ES).map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/spesa-pensioni/" : "/gasto-pensiones/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Adónde van tus cotizaciones? →", "Dove finiscono i tuoi contributi? →")}
        </Link>
        <Link href={it ? "/spesa-sanita/" : "/gasto-sanidad/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("El dinero de la sanidad", "I soldi della sanità")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function StipendioClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
