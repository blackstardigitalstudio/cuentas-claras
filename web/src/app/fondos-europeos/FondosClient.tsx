"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";

// Cifras OFICIALES. ES: Plan de Recuperación / Ministerio de Hacienda — hasta 163.000
// M€ (≈80.000 M€ a fondo perdido); recibido 78.000 M€ tras el sexto pago (Hacienda,
// 11/08/2026) = 48% de 163.000 M€. Séptimo y último pago (25.861 M€): visto bueno de la
// Comisión el 30/11/2026, falta la ratificación del Consejo. IT: PNRR 194,4 mld € (71,8
// sovvenzioni + 122,6 prestiti); ≈85% ricevuto prima dell'ultima rata (28,4 mld, sì
// preliminare della Commissione il 30/11/2026, IP/26/2619). Cierre del fondo: fin 2026.
const HACIENDA_6 = "https://www.hacienda.gob.es/en-GB/Prensa/Noticias/Paginas/2026/20260811-NP-PAGO-SEXTO-DESEMBOLSO-PRTR.aspx";
const HACIENDA_7 = "https://www.hacienda.gob.es/es-es/prensa/noticias/paginas/2026/20261130-np-ceuropea-septimo-desembolso.aspx";
const CE_IT_10 = "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2619";
const FONDS = [
  { code: "es", flag: "🇪🇸", nameEs: "España", nameIt: "Spagna", planEs: "Plan de Recuperación", planIt: "Plan de Recuperación",
    totalEs: "163.000 M€", totalIt: "163 miliardi €", grantsEs: "~80.000 M€", grantsIt: "~80 miliardi €",
    recvEs: "~78.000 M€", recvIt: "~78 miliardi €", pct: 48, accent: "#a5b4fc" },
  { code: "it", flag: "🇮🇹", nameEs: "Italia", nameIt: "Italia", planEs: "PNRR", planIt: "PNRR",
    totalEs: "194.400 M€", totalIt: "194,4 miliardi €", grantsEs: "71.800 M€", grantsIt: "71,8 miliardi €",
    recvEs: "~165.000 M€", recvIt: "~165 miliardi €", pct: 85, accent: "#34d399" },
];

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={t("Monedas de euro y bandera de la UE", "Monete in euro e bandiera UE")}
          kicker={t("🇪🇺 Fondos europeos · cifras oficiales", "🇪🇺 Fondi europei · cifre ufficiali")}
          title={t("EL DINERO DE EUROPA:", "I SOLDI DELL'EUROPA:")}
          highlight={t("¿ADÓNDE VA?", "DOVE VANNO?")}
          stat={t("163.000 M€", "194,4 miliardi €")}
          statLabel={t("para España (Next Generation)", "per l'Italia (PNRR)")}
          accent="#60a5fa"
          accent2="#fbbf24"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "Cuánto dinero manda Europa a España e Italia tras la pandemia, para qué, y cuánto ha llegado ya. Cifras oficiales.",
            "Quanti soldi manda l'Europa a Spagna e Italia dopo la pandemia, per cosa, e quanti sono già arrivati. Cifre ufficiali.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Tras el COVID, Europa creó un fondo gigante (Next Generation EU) para modernizar los países. Parte es dinero REGALADO (a fondo perdido, no se devuelve) y parte son PRÉSTAMOS (sí se devuelven, pero baratos). Cada país tenía su plan, con metas que había que cumplir antes del 31 de agosto de 2026 para cobrar. En España se llama Plan de Recuperación; en Italia, PNRR.",
            "Dopo il COVID, l'Europa ha creato un fondo gigante (Next Generation EU) per modernizzare i Paesi. Una parte è denaro REGALATO (a fondo perduto, non si restituisce) e una parte sono PRESTITI (si restituiscono, ma a poco prezzo). Ogni Paese aveva il suo piano, con traguardi da raggiungere entro il 31 agosto 2026 per incassare. In Italia si chiama PNRR; in Spagna, Plan de Recuperación.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* Dos países */}
      <div className="grid sm:grid-cols-2 gap-3 mt-6">
        {FONDS.map((d) => (
          <div key={d.code} className="glass p-5 relative overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${d.accent},transparent)` }} />
            <p className="text-sm font-semibold">{d.flag} {it ? d.nameIt : d.nameEs} <span className="text-muted font-normal">· {it ? d.planIt : d.planEs}</span></p>
            <p className="tabular text-3xl font-bold mt-2" style={{ color: d.accent }}>{it ? d.totalIt : d.totalEs}</p>
            <p className="text-[11px] text-muted">{t("en total (Next Generation)", "in totale (Next Generation)")}</p>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted">{t("a fondo perdido (regalado)", "a fondo perduto (regalato)")}</span>
                <span className="tabular font-semibold" style={{ color: d.accent }}>{it ? d.grantsIt : d.grantsEs}</span>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted">{d.code === "es" ? t("recibido (agosto 2026, de 163.000 M€)", "ricevuto (agosto 2026, su 163 miliardi)") : t("recibido antes del último pago", "ricevuto prima dell'ultima rata")}</span>
                  <span className="tabular font-semibold" style={{ color: d.accent }}>{it ? d.recvIt : d.recvEs} · {d.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full" style={{ width: `${d.pct}%`, background: `linear-gradient(90deg, ${d.accent}, #fbbf24)` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-muted mt-3">
        {t(
          "El fondo europeo (Next Generation EU) reparte en total 672.500 M€ entre todos los países, y se cierra a finales de 2026.",
          "Il fondo europeo (Next Generation EU) distribuisce in tutto 672.500 milioni di € tra tutti i Paesi, e si chiude a fine 2026.",
        )}
      </p>

      {/* Últimos pagos */}
      <section className="mt-8 glass p-5">
        <h2 className="text-lg font-semibold mb-2">{t("El último pago: ¿cuándo llega?", "L'ultima rata: quando arriva?")}</h2>
        <div className="flex flex-col gap-3 text-sm text-muted country-flip">
          <p className="country-es">
            {t(
              "🇪🇸 España pidió 25.861 M€ en su séptimo y último pago. El 30 de noviembre de 2026 la Comisión Europea dio por cumplidos 141 de sus 148 hitos y objetivos. Los otros siete los ve cumplidos solo en parte: España tiene dos meses para presentar alegaciones antes de la decisión final. Falta todavía que el Consejo de la UE lo ratifique. Por reglamento, el dinero debe llegar antes del 31 de diciembre de 2026.",
              "🇪🇸 La Spagna ha chiesto 25.861 milioni di € con la settima e ultima rata. Il 30 novembre 2026 la Commissione europea le ha riconosciuto 141 traguardi su 148. Gli altri sette li considera raggiunti solo in parte: la Spagna ha due mesi per presentare le sue ragioni prima della decisione finale. Manca ancora la ratifica del Consiglio dell'UE. Per regolamento, i soldi devono arrivare entro il 31 dicembre 2026.",
            )}{" "}
            <a href={HACIENDA_7} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Hacienda", "Ministero delle Finanze spagnolo")}</a>
          </p>
          <p className="country-it">
            {t(
              "🇮🇹 El 30 de noviembre de 2026 Bruselas dijo sí, por ahora de forma preliminar, al último pago de Italia: 28.400 M€. Cuando llegue, Italia habrá cobrado los 194.400 M€ enteros. Faltan el dictamen del Comité Económico y Financiero (tiene cuatro semanas) y la decisión de pago de la Comisión.",
              "🇮🇹 Il 30 novembre 2026 Bruxelles ha detto sì, per ora in via preliminare, all'ultima rata da 28,4 miliardi: quando arriva, l'Italia avrà preso tutti i 194,4 miliardi. Mancano il parere del Comitato economico e finanziario (ha quattro settimane) e la decisione di pagamento della Commissione.",
            )}{" "}
            <a href={CE_IT_10} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Comisión Europea", "Commissione europea")}</a>
          </p>
        </div>
      </section>

      <ShareBar className="mt-6" text={t("🇪🇺 España ya ha recibido 78.000 M€ de los fondos europeos, el 48% de los 163.000 posibles. Falta el último pago, de 25.861 M€. 👀 Cifras oficiales", "🇪🇺 PNRR: l'Italia ha già avuto circa l'85% dei 194,4 miliardi. L'ultima rata da 28,4 miliardi ha avuto il primo sì di Bruxelles. 👀 Cifre ufficiali")} />

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {(it
            ? [
                { q: "Quanti soldi riceve l'Italia con il PNRR?", a: "194,4 miliardi di euro: 71,8 a fondo perduto (regalati) e 122,6 in prestiti a basso costo. Prima dell'ultima rata l'Italia aveva ricevuto circa l'85%. Il 30 novembre 2026 la Commissione europea ha detto sì, in via preliminare, agli ultimi 28,4 miliardi. Fonte: Commissione europea." },
                { q: "Quanti soldi riceve la Spagna?", a: "Fino a 163.000 milioni di euro (circa 80.000 a fondo perduto). L'11 agosto 2026 ne aveva ricevuti 78.000 milioni, il 48% di quel massimo. Manca la settima e ultima rata, da 25.861 milioni: la Commissione l'ha promossa il 30 novembre 2026, ma serve ancora la ratifica del Consiglio dell'UE. Fonte: Ministero delle Finanze spagnolo." },
                { q: "Questi soldi vanno restituiti?", a: "Una parte no (le sovvenzioni «a fondo perduto»); l'altra sì (i prestiti, ma a condizioni vantaggiose). Dipende da quanto ogni Paese chiede come prestito." },
                { q: "Entro quando andavano spesi?", a: "Il fondo europeo si chiude a fine 2026. I traguardi andavano raggiunti entro il 31 agosto 2026 e le ultime richieste di pagamento andavano presentate entro fine settembre 2026. L'Europa fa gli ultimi pagamenti entro il 31 dicembre 2026." },
                { q: "Da dove escono questi soldi?", a: "Li mette l'Unione Europea insieme (un debito comune europeo), che poi viene restituito da tutti i Paesi nel tempo." },
              ]
            : [
                { q: "¿Cuánto dinero recibe España de Europa?", a: "Hasta 163.000 millones de euros (unos 80.000 a fondo perdido). El 11 de agosto de 2026 había recibido 78.000 millones, el 48% de ese máximo. Le falta el séptimo y último pago, de 25.861 millones: la Comisión le dio el visto bueno el 30 de noviembre de 2026, pero aún falta que lo ratifique el Consejo de la UE. Fuente: Ministerio de Hacienda." },
                { q: "¿Cuánto recibe Italia con el PNRR?", a: "194.400 millones de euros: 71.800 a fondo perdido (regalados) y 122.600 en préstamos baratos. Antes del último pago había recibido en torno al 85%. El 30 de noviembre de 2026 la Comisión dio luz verde, de forma preliminar, a los últimos 28.400 millones. Fuente: Comisión Europea." },
                { q: "¿Hay que devolver este dinero?", a: "Una parte no (las subvenciones «a fondo perdido»); la otra sí (los préstamos, pero en condiciones ventajosas). Depende de cuánto pida cada país como préstamo." },
                { q: "¿Hasta cuándo había plazo para gastarlo?", a: "El fondo europeo se cierra a finales de 2026. Los hitos tenían que estar cumplidos antes del 31 de agosto de 2026 y las últimas solicitudes de pago se presentaban antes de finales de septiembre de 2026. Europa hace los últimos pagos antes del 31 de diciembre de 2026." },
                { q: "¿De dónde sale ese dinero?", a: "Lo pone la Unión Europea en conjunto (una deuda común europea), que luego se devuelve entre todos los países con el tiempo." },
              ]
          ).map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-muted mt-6">
        {t("Fuentes: ", "Fonti: ")}
        <a href={HACIENDA_6} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Hacienda, sexto pago (ES)", "Ministero delle Finanze spagnolo, sesta rata (ES)")}</a>
        {" · "}
        <a href="https://planderecuperacion.gob.es/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Plan de Recuperación (ES)</a>
        {" · "}
        <a href="https://www.italiadomani.gov.it/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Italia Domani (IT)</a>
        {" · "}
        <a href="https://commission.europa.eu/strategy-and-policy/recovery-plan-europe_en" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Comisión Europea", "Commissione Europea")}</a>.
      </p>

      <nav className="mt-8 flex flex-wrap gap-3">
        <Link href={it ? "/debito-pubblico/" : "/deuda-nacional/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto debe el Estado? →", "Quanto deve lo Stato? →")}
        </Link>
        <Link href="/" className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Buscar tu ciudad", "Cerca la tua città")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function FondosClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
