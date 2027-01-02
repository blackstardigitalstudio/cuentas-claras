"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import { FAQ_ES, FAQ_IT } from "./faq";

// Sueldos TÍPICOS (brutos/año) de profesiones públicas — pagadas con dinero público.
// NO son cifras fijas: varían mucho por comunidad/región, antigüedad y categoría.
// Se muestran como valores típicos con una nota de rango. Fuentes: INE (ES),
// CCNL comparto y contratos públicos (IT).
// Dal 2/01/2027 insegnanti, infermieri e polizia vengono dai documenti ufficiali delle loro pagine
// (sueldo-profesor, sueldo-enfermera, sueldo-policia-guardia-civil). I medici restano cifre tipiche.
type Pro = { es: string; it: string; amount: number; noteEs: string; noteIt: string; href?: { es: string; it: string } };
const PRO_ES: Pro[] = [
  { es: "Médico/a (sanidad pública)", it: "Medico (sanità pubblica)", amount: 54000, noteEs: "de 35.000 a +100.000 según antigüedad", noteIt: "da 35.000 a +100.000 secondo l'anzianità" },
  { es: "Profesor/a (secundaria)", it: "Professore (superiori)", amount: 34977, noteEs: "Madrid 2026, al empezar, sin las pagas extra", noteIt: "Madrid 2026, all'inizio, senza le mensilità extra", href: { es: "/sueldo-profesor/", it: "/stipendio-insegnante/" } },
  { es: "Enfermero/a", it: "Infermiere", amount: 30421, noteEs: "Madrid 2026, sin turnos; en Murcia, 38.919", noteIt: "Madrid 2026, senza turni; in Murcia 38.919", href: { es: "/sueldo-enfermera/", it: "/stipendio-infermiere/" } },
  { es: "Policía Nacional", it: "Polizia Nazionale", amount: 19735, noteEs: "solo la base de 2027; falta el complemento del puesto", noteIt: "solo la base 2027; manca l'extra legato al posto", href: { es: "/sueldo-policia-guardia-civil/", it: "/quanto-guadagna-un-carabiniere/" } },
];
const PRO_IT: Pro[] = [
  { es: "Médico/a (SSN)", it: "Medico (SSN)", amount: 60000, noteEs: "al inicio; hasta 80.000+ y jefes ~110.000", noteIt: "all'inizio; fino a 80.000+ e primari ~110.000" },
  { es: "Profesor/a", it: "Insegnante (di ruolo)", amount: 28246, noteEs: "primaria, al empezar (2027); hasta 47.226 en el instituto", noteIt: "primaria, all'inizio (2027); fino a 47.226 alle superiori", href: { es: "/sueldo-profesor/", it: "/stipendio-insegnante/" } },
  { es: "Enfermero/a", it: "Infermiere", amount: 28049, noteEs: "contrato en vigor, sin turnos", noteIt: "contratto in vigore, senza turni", href: { es: "/sueldo-enfermera/", it: "/stipendio-infermiere/" } },
  { es: "Policía", it: "Poliziotto", amount: 31443, noteEs: "al empezar, 2027, sin turnos", noteIt: "a inizio carriera, 2027, senza turni", href: { es: "/sueldo-policia-guardia-civil/", it: "/quanto-guadagna-un-carabiniere/" } },
];

function Section({ code, rows }: { code: "es" | "it"; rows: Pro[] }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const eur = (n: number) => `${n.toLocaleString("de-DE")} €`;
  const flag = code === "es" ? "🇪🇸" : "🇮🇹";
  const heading = code === "es" ? (it ? "Spagna" : "España") : "Italia";
  const max = Math.max(...rows.map((r) => r.amount));
  const accent = code === "es" ? "#22d3ee" : "#34d399";
  return (
    <section className="mt-8">
      <h2 className="text-lg md:text-xl font-semibold mb-1">{flag} {heading}</h2>
      <p className="text-[11px] text-cyan/70 mb-4">{it ? "Lordo all'anno. Leggi la nota: non tutte comprendono le stesse voci." : "Bruto al año. Lee la nota de cada cifra: no todas incluyen lo mismo."}</p>
      <ol className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.es} className="glass flex items-center gap-3 px-3 py-2.5">
            <span className="flex-1 min-w-0">
              {r.href ? (
                <Link href={it ? r.href.it : r.href.es} className="block truncate font-medium underline decoration-white/20 underline-offset-4 hover:decoration-cyan">{it ? r.it : r.es} →</Link>
              ) : (
                <span className="block truncate font-medium">{it ? r.it : r.es}</span>
              )}
              <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full" style={{ width: `${Math.max(10, (r.amount / max) * 100)}%`, background: `linear-gradient(90deg, ${accent}, #a78bfa)` }} />
              </span>
              <span className="text-[10px] text-muted">{it ? r.noteIt : r.noteEs}</span>
            </span>
            <span className="tabular text-sm font-semibold shrink-0" style={{ color: accent }}>{eur(r.amount)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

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
          alt={t("Monedas de euro", "Monete da un euro")}
          kicker={t("💼 Sueldos públicos · datos oficiales", "💼 Stipendi pubblici · dati ufficiali")}
          title={t("¿CUÁNTO GANA UN", "QUANTO GUADAGNA UN")}
          highlight={t("MÉDICO O UN PROFESOR?", "MEDICO O UN PROF?")}
          stat={t("54.000 €", "60.000 €")}
          statLabel={t("un médico en la pública (al año)", "un medico all'inizio (all'anno)")}
          accent="#22d3ee"
          accent2="#34d399"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "Cuánto gana un médico, un profesor, un enfermero o un policía. Trabajan para todos y cobran con dinero público. Sueldos típicos, con la fuente.",
            "Quanto guadagna un medico, un prof, un infermiere o un poliziotto. Lavorano per tutti e sono pagati con soldi pubblici. Stipendi tipici, con la fonte.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Un médico, un profesor o un policía trabajan para el Estado: su sueldo lo pagas tú con tus impuestos. No hay una cifra única: depende de la región, de los años trabajados y del puesto. Aquí ves una cifra de partida para cada uno, con su nota.",
            "Un medico, un prof o un poliziotto lavorano per lo Stato: il loro stipendio lo paghi tu con le tue tasse. Non c'è una cifra unica: dipende dalla regione, dagli anni di lavoro e dal ruolo. Qui vedi una cifra di partenza per ognuno, con la sua nota.",
          )}</p>
        </SimpleExplainer>
      </div>

      <div className="mt-5 glass p-4 border border-amber-400/25">
        <p className="text-xs text-amber-200/90">
          ⚠️ {t(
            "Estas cifras son TÍPICAS (bruto/año), no fijas: cambian mucho según la comunidad/región, la antigüedad y la categoría. Al empezar se cobra menos; con años de carrera, bastante más.",
            "Queste cifre sono TIPICHE (lordo/anno), non fisse: cambiano molto secondo la regione, l'anzianità e la categoria. All'inizio si prende meno; con gli anni, parecchio di più.",
          )}
        </p>
      </div>

      <Section code="es" rows={PRO_ES} />
      <p className="text-[11px] text-muted mt-3">{t("Fuente: ", "Fonte: ")}
        <a href="https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177025&menu=ultiDatos&idp=1254735976596" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("INE (Encuesta de Estructura Salarial) y tablas oficiales", "INE (Indagine sulle retribuzioni) e tabelle ufficiali")}</a>.
      </p>

      <Section code="it" rows={PRO_IT} />
      <p className="text-[11px] text-muted mt-3">{t("Fuente: contratos del sector público (ARAN), decreto 226/2026 y datos oficiales. Cada página enlaza su documento.", "Fonte: contratti del settore pubblico (ARAN), decreto 226/2026 e dati ufficiali. Ogni pagina linka il suo documento.")}</p>

      <ShareBar className="mt-6" text={t("💼 En España un médico de la pública cobra ~54.000 €/año; en Italia empieza en ~60.000 €. Un enfermero, desde unos 28.000 € en Italia y 30.400 € en Madrid. 👀 Sueldos públicos típicos, con fuente", "💼 In Spagna un medico pubblico prende ~54.000 €/anno; in Italia parte da ~60.000 €. Un infermiere, da circa 28.000 € in Italia e 30.400 € a Madrid. 👀 Stipendi pubblici tipici, con fonte")} />

      {/* FAQ */}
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
        <Link href={it ? "/stipendi-politici/" : "/sueldos-politicos/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto cobra un político? →", "Quanto guadagna un politico? →")}
        </Link>
        <Link href={it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Los sueldos de los alcaldes", "Gli stipendi dei sindaci")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-carabiniere/" : "/sueldo-policia-guardia-civil/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Guardia civil y policía, 2027", "Carabiniere e poliziotto, 2027")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function ProfesionesClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
