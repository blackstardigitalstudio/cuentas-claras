"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
// Solo TIPOS: las cifras llegan por props desde page.tsx (servidor), así
// rankings-es.json no entra en el bundle del navegador.
import type { Dati, Faq, Fonte } from "./dati";

// Punto de miles también en números de 4 cifras (7.995 €), igual en ES e IT.
const miles = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const eu = (n: number) => `${miles(Math.round(n).toString())} €`;
const dec = (n: number) => {
  const [i, d] = n.toFixed(2).split(".");
  return `${miles(i)},${d} €`;
};
const pct = (n: number) => String(n).replace(".", ",");

function FonteLink({ f }: { f: Fonte }) {
  return (
    <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
      {f.name}
    </a>
  );
}

function Fonti({ label, fonti }: { label: string; fonti: Fonte[] }) {
  return (
    <p className="text-[11px] text-muted mt-3">
      {label}{" "}
      {fonti.map((f, i) => (
        <span key={f.url}>
          {i > 0 ? " · " : ""}
          <FonteLink f={f} />
        </span>
      ))}
      .
    </p>
  );
}

type Riga = { label: string; value: string; sub?: string };

function Tabella({ rows, accent }: { rows: Riga[]; accent: string }) {
  return (
    <ol className="space-y-1.5">
      {rows.map((r) => (
        <li key={r.label} className="glass flex items-center gap-3 px-3 py-3">
          <span className="flex-1 min-w-0">
            <span className="block font-medium">{r.label}</span>
            {r.sub ? <span className="block text-[11px] text-muted mt-0.5">{r.sub}</span> : null}
          </span>
          <span className="tabular text-sm font-semibold shrink-0 text-right" style={{ color: accent }}>{r.value}</span>
        </li>
      ))}
    </ol>
  );
}

function Spagna({ d, principale }: { d: Dati; principale: boolean }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const F = d.FUENTES;
  const rows: Riga[] = [
    { label: t("Presidente del Gobierno", "Presidente del Governo"), value: dec(d.PRES_2025), sub: t(`${dec(d.PRES_MES)} al mes`, `${dec(d.PRES_MES)} al mese`) },
    { label: t("Vicepresidente", "Vicepresidente"), value: dec(d.VICE_2025), sub: t(`${dec(d.VICE_MES)} al mes · sin trienios`, `${dec(d.VICE_MES)} al mese · senza scatti di anzianità`) },
    { label: t("Ministro", "Ministro"), value: dec(d.MIN_2025), sub: t(`${dec(d.MIN_MES)} al mes · sin trienios`, `${dec(d.MIN_MES)} al mese · senza scatti di anzianità`) },
  ];
  const alc = d.ALCALDES_SOPRA;
  return (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold mb-1">
        🇪🇸 {principale ? t(`Lo que cobra el Gobierno de España en ${d.ANNO_ES}`, `Quanto prende il Governo spagnolo nel ${d.ANNO_ES}`) : t(`Y en España, ¿cuánto cobra un ministro?`, `E in Spagna, quanto guadagna un ministro?`)}
      </h2>
      <p className="text-[11px] text-cyan/70 mb-4">
        {t(`Bruto al año, en 12 pagas y sin pagas extra. Datos de ${d.ANNO_ES}.`, `Lordo all'anno, in 12 mensilità e senza tredicesima. Dati del ${d.ANNO_ES}.`)}
      </p>
      <Tabella rows={rows} accent="#a5b4fc" />
      <p className="text-sm text-muted mt-3">
        {t(
          "¿Y si es funcionario? Suma sus trienios, lo que se cobra por cada tres años de antigüedad. Por eso un vicepresidente puede aparecer con más que el presidente.",
          "E se è un dipendente pubblico? Somma i suoi scatti di anzianità (i «trienios»). Per questo un vicepresidente può risultare più alto del presidente.",
        )}
      </p>
      <p className="text-sm text-muted mt-2">
        {t(
          `La ley de partida es la de Presupuestos de 2023, todavía prorrogada: presidente ${dec(d.LEY_2023.pres)}, vicepresidente ${dec(d.LEY_2023.vice)}, ministro ${dec(d.LEY_2023.min)}. A eso se suman las subidas de cada año: en ${d.ANNO_ES}, un ${pct(d.SUBIDA_2025_PCT)}%.`,
          `La legge di partenza è il bilancio dello Stato del 2023, ancora prorogato: presidente ${dec(d.LEY_2023.pres)}, vicepresidente ${dec(d.LEY_2023.vice)}, ministro ${dec(d.LEY_2023.min)}. Poi si sommano gli aumenti di ogni anno: nel ${d.ANNO_ES}, +${pct(d.SUBIDA_2025_PCT)}%.`,
        )}
      </p>
      <Fonti label={t("Fuente:", "Fonte:")} fonti={[F.transparenciaAltosCargos, F.transparenciaPresidencia, F.boeLey31]} />

      {principale ? (
        <div className="glass p-5 mt-6">
          <h3 className="font-semibold mb-2">📅 {t("¿Y en 2026?", "E nel 2026?")}</h3>
          <p className="text-sm text-muted">
            {t(
              `La regla ya está aprobada: un ${pct(d.SUBIDA_2026_PCT)}% más sobre lo que se cobraba a 31 de diciembre de 2025. Y otro ${pct(d.SUBIDA_2026_EXTRA_PCT)}% solo si los precios (el IPC) suben por encima del límite fijado. Las cifras oficiales de 2026 se esperan en enero de 2027: hasta entonces, aquí no ponemos ninguna estimación.`,
              `La regola è già approvata: +${pct(d.SUBIDA_2026_PCT)}% su quanto si prendeva al 31 dicembre 2025. E un altro ${pct(d.SUBIDA_2026_EXTRA_PCT)}% solo se i prezzi (l'IPC) salgono oltre la soglia fissata. Le cifre ufficiali del 2026 sono attese a gennaio 2027: fino ad allora qui non mettiamo stime.`,
            )}
          </p>
          <Fonti label={t("Fuente:", "Fonte:")} fonti={[F.boeRdl14]} />
        </div>
      ) : null}

      {alc.length ? (
        <div className="glass p-5 mt-6">
          <h3 className="font-semibold mb-2">🤔 {t("¿Un alcalde que cobra más que el presidente?", "Un sindaco che prende più del presidente?")}</h3>
          <p className="text-sm text-muted">
            {t(
              `Sí. Con los últimos datos de los alcaldes (${d.ALCALDES_ANNO}), ${alc.length === 1 ? "uno cobró" : `${alc.length} cobraron`} más que el presidente del Gobierno en ${d.ANNO_ES}:`,
              `Sì. Con gli ultimi dati sui sindaci spagnoli (${d.ALCALDES_ANNO}), ${alc.length === 1 ? "uno ha preso" : `${alc.length} hanno preso`} più del presidente del Governo nel ${d.ANNO_ES}:`,
            )}
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {alc.map((a) => (
              <li key={a.name} className="flex justify-between gap-3">
                <span>{a.name}</span>
                <span className="tabular font-medium">{eu(a.amount)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-3 border-t border-[var(--panel-border)] pt-1 mt-1">
              <span className="text-muted">{t("Presidente del Gobierno", "Presidente del Governo")}</span>
              <span className="tabular font-medium text-muted">{eu(d.PRES_2025)}</span>
            </li>
          </ul>
          <Link href={it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/"} className="inline-block mt-3 text-sm underline hover:text-cyan">
            {t("Mira cuánto cobra tu alcalde →", "Guarda gli stipendi dei sindaci →")}
          </Link>
        </div>
      ) : null}
    </section>
  );
}

function Italia({ d, principale }: { d: Dati; principale: boolean }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const F = d.FUENTES;
  const rows: Riga[] = [
    {
      label: t("Ministro o subsecretario que ya es parlamentario", "Ministro o sottosegretario che è già parlamentare"),
      value: "+0 €",
      sub: t("Del Gobierno no cobra nada más: se queda con el sueldo de parlamentario", "Dal Governo niente in più: tiene lo stipendio da parlamentare"),
    },
    {
      label: t("Ministro que no es parlamentario", "Ministro che non è parlamentare"),
      value: t(`${dec(d.MIN_IT_NON_PARL_MESE)}/mes`, `${dec(d.MIN_IT_NON_PARL_MESE)}/mese`),
      sub: t(
        `Bruto, 12 meses (${dec(d.MIN_IT_NON_PARL_ANNO)} al año) + dieta de ${dec(d.DIARIA_IT_NETTA)} netos en los meses que le toca`,
        `Lordo, 12 mesi (${dec(d.MIN_IT_NON_PARL_ANNO)} l'anno) + diaria di ${dec(d.DIARIA_IT_NETTA)} netti nei mesi in cui matura`,
      ),
    },
    {
      label: t("Presidente del Consejo (hoy)", "Presidente del Consiglio (oggi)"),
      value: "0 €",
      sub: t("De la Presidencia no cobra nada: solo su sueldo de diputada", "Dalla Presidenza niente: solo lo stipendio da deputata"),
    },
    {
      label: t("Diputado", "Deputato"),
      value: t(`${eu(d.DEPUTATO_IT_MESE)}/mes`, `${eu(d.DEPUTATO_IT_MESE)}/mese`),
      sub: t("Bruto, más dieta y reembolsos de la Cámara", "Lordo, più diaria e rimborsi della Camera"),
    },
  ];
  return (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold mb-1">
        🇮🇹 {principale ? t("Lo que cobra el Gobierno italiano", "Quanto prende chi sta al Governo in Italia") : t("Y en Italia, ¿cuánto cobra un ministro?", "E in Italia, quanto guadagna un ministro?")}
      </h2>
      <p className="text-[11px] text-cyan/70 mb-4">
        {t("Todo depende de una cosa: si ya se sienta en el Parlamento.", "Tutto dipende da una cosa: se siede già in Parlamento.")}
      </p>
      <Tabella rows={rows} accent="#34d399" />
      <p className="text-sm text-muted mt-3">
        {t(
          `Desde 2013 la ley prohíbe sumar los dos sueldos. Un ministro que no es parlamentario cobra unos ${eu(d.DIFF_DEP_MIN_IT)} brutos al mes menos que un diputado, sin contar la dieta. El presidente del Consejo, por ley de 1952, tendría el sueldo de ministro más un 50%: hoy no se paga, porque no se suma al de parlamentario.`,
          `Dal 2013 la legge vieta di sommare i due stipendi. Un ministro che non è parlamentare prende circa ${eu(d.DIFF_DEP_MIN_IT)} lordi al mese meno di un deputato, senza contare la diaria. Al presidente del Consiglio la legge del 1952 darebbe lo stipendio da ministro più il 50%: oggi non viene pagato, perché non si somma a quello da parlamentare.`,
        )}
      </p>
      <p className="text-sm text-muted mt-2">
        {t(
          "Las cifras del ministro no parlamentario son las de las declaraciones publicadas por el Gobierno italiano (la más reciente, de enero de 2023).",
          "Le cifre del ministro non parlamentare sono quelle delle dichiarazioni pubblicate dal Governo (la più recente datata gennaio 2023). Un esempio di ministro parlamentare: la dichiarazione del ministro della Giustizia del 16/11/2022.",
        )}
      </p>
      <Fonti
        label={t("Fuente:", "Fonte:")}
        fonti={[F.gazzettaDl54, F.governoMinistro, F.maseSottosegretario, F.governoPremier, ...(it ? [F.giustizia] : []), F.camera]}
      />
    </section>
  );
}

function Inner({ faq, risposta, d }: { faq: Faq[]; risposta: string; d: Dati }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);

  const kpi = it
    ? [
        { v: "+0 €", l: "Ministro parlamentare: in più dal Governo", c: "#34d399" },
        { v: eu(d.MIN_IT_NON_PARL_MESE), l: "Ministro non parlamentare, al mese", c: "#22d3ee" },
        { v: eu(d.DEPUTATO_IT_MESE), l: "Deputato, al mese", c: "#a5b4fc" },
      ]
    : [
        { v: eu(d.PRES_2025), l: "Presidente, al año", c: "#a5b4fc" },
        { v: eu(d.VICE_2025), l: "Vicepresidente, al año", c: "#22d3ee" },
        { v: eu(d.MIN_2025), l: "Ministro, al año", c: "#34d399" },
      ];

  const sorelle = [
    { href: it ? "/stipendi-politici/" : "/sueldos-politicos/", l: t("Sueldos de los políticos", "Stipendi dei politici") },
    { href: it ? "/quanto-guadagna-un-deputato/" : "/cuanto-gana-un-diputado/", l: t("Cuánto gana un diputado", "Quanto guadagna un deputato") },
    { href: it ? "/quanto-guadagna-un-senatore-in-spagna/" : "/cuanto-cobra-un-senador/", l: t("Cuánto cobra un senador", "Quanto guadagna un senatore in Spagna") },
    { href: it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/", l: t("Sueldos de los alcaldes", "Stipendi dei sindaci") },
  ];

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/justice.jpg"
          alt={t("Edificio institucional", "Edificio istituzionale")}
          kicker={t(`🏛️ Gobierno de España · ${d.ANNO_ES}`, "🏛️ Governo italiano")}
          title={t("¿CUÁNTO COBRA", "QUANTO GUADAGNA")}
          highlight={t("UN MINISTRO?", "UN MINISTRO?")}
          stat={it ? "0 €" : eu(d.MIN_2025)}
          statLabel={t(`brutos al año (${d.ANNO_ES})`, "in più, se è già parlamentare")}
          accent="#a5b4fc"
          accent2="#34d399"
        />
      </div>

      <header className="pt-5">
        {/* La respuesta directa va arriba: es la que Google y los buscadores con IA citan. */}
        <p className="text-base md:text-lg max-w-2xl">{risposta}</p>
        <p className="text-sm text-muted max-w-2xl mt-2">
          {t("Cifras oficiales. Hablamos del cargo, no de la persona.", "Cifre ufficiali. Parliamo della carica, non della persona.")}
        </p>
      </header>

      <div className="mt-5">
        {it ? (
          <SimpleExplainer title="Il trucco: lo stipendio da ministro non si somma a quello da deputato" by="te lo spiega Claro">
            <p>
              Pensi che un ministro prenda due stipendi: quello da parlamentare e quello da ministro. No. Dal 2013 la legge lo
              vieta. Chi è già deputato o senatore non prende niente in più dal Governo: tiene lo stipendio da parlamentare,
              con diaria e rimborsi. Lo stipendio da ministro lo prende solo chi non siede in Parlamento. E il premier? Stessa
              regola: oggi dalla Presidenza del Consiglio prende 0 €.
            </p>
          </SimpleExplainer>
        ) : (
          <SimpleExplainer title="12 pagas y ninguna extra: así cobra el Gobierno" by="te lo explica Claro">
            <p>
              Muchos trabajadores cobran 14 pagas: los 12 meses y dos extras, en verano y en Navidad. El Gobierno no. La ley de
              Presupuestos dice que el presidente, los vicepresidentes y los ministros cobran en 12 pagas, sin extras. Así que
              divides lo del año entre 12 y te sale lo de cada mes. Un ministro: unos {eu(d.MIN_MES)} brutos al mes.
            </p>
          </SimpleExplainer>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-6">
        {kpi.map((k) => (
          <div key={k.l} className="glass p-3 md:p-4 text-center">
            <p className="tabular text-base md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {it ? (
        <>
          <Italia d={d} principale />
          <Spagna d={d} principale={false} />
        </>
      ) : (
        <>
          <Spagna d={d} principale />
          <Italia d={d} principale={false} />
        </>
      )}

      <ShareBar
        className="mt-8"
        text={t(
          `🏛️ Un ministro en España cobra ${eu(d.MIN_2025)} brutos al año; el presidente del Gobierno, ${eu(d.PRES_2025)} (${d.ANNO_ES}). En 12 pagas, sin extras. Cifras oficiales`,
          `🏛️ In Italia un ministro che è già parlamentare non prende un euro in più dal Governo. Chi non lo è: ${eu(d.MIN_IT_NON_PARL_MESE)} lordi al mese. Cifre ufficiali`,
        )}
      />

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {faq.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3" aria-label={t("Más sueldos públicos", "Altri stipendi pubblici")}>
        {sorelle.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            className={
              i === 0
                ? "px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block"
                : "px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block"
            }
          >
            {s.l} {i === 0 ? "→" : ""}
          </Link>
        ))}
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

// FAQ, respuesta y cifras llegan del servidor (./dati.ts): el JSON-LD y lo que
// se ve son el mismo texto.
export default function GobiernoClient({ locale, faq, risposta, dati }: { locale?: "es" | "it"; faq: Faq[]; risposta: string; dati: Dati }) {
  return (
    <LocaleProvider force={locale}>
      <Inner faq={faq} risposta={risposta} d={dati} />
    </LocaleProvider>
  );
}
