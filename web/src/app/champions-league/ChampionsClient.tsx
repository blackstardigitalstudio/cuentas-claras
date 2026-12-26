"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import { FAQ_ES, FAQ_IT } from "./faq";

// Cifras OFICIALES de la UEFA — Champions League 2026/27 (36 clubes). En euros.
// Fuente: circular UEFA 48/2026 del 13/07/2026, leída el 26/12/2026. Importes iguales a
// 2025/26. La UEFA los da como provisionales hasta la confirmación final.
const CIRCULAR = "https://www.ksi.is/api/download/media/e1wixrnh/20260713_circular_2026_48_en-1.pdf";
const eur = (m: number, it: boolean) => `${m.toLocaleString(it ? "it" : "es", { maximumFractionDigits: 2 })} mln €`;

// Bonus por fase de la eliminatoria (además de lo de la fase liga).
const STAGES = [
  { es: "Playoff (repesca)", it: "Playoff (spareggio)", amount: 1, tier: "PO" },
  { es: "Octavos de final", it: "Ottavi di finale", amount: 11, tier: "R16" },
  { es: "Cuartos de final", it: "Quarti di finale", amount: 12.5, tier: "QF" },
  { es: "Semifinales", it: "Semifinali", amount: 15, tier: "SF" },
  { es: "Jugar la final", it: "Giocare la finale", amount: 18.5, tier: "FIN" },
  { es: "Ganar la Champions", it: "Vincere la Champions", amount: 6.5, tier: "🏆" },
];

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const max = Math.max(...STAGES.map((s) => s.amount));

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/italy-stadium.jpg"
          alt={t("Estadio de Champions League", "Stadio di Champions League")}
          kicker={t("🏆 Champions League 2026/27 · cifras oficiales UEFA", "🏆 Champions League 2026/27 · cifre ufficiali UEFA")}
          title={t("LA CHAMPIONS:", "LA CHAMPIONS:")}
          highlight={t("CUÁNTO SE GANA", "QUANTO SI GUADAGNA")}
          stat="18,62 mln €"
          statLabel={t("solo por participar (por club)", "solo per partecipare (per club)")}
          accent="#60a5fa"
          accent2="#a78bfa"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "Cuánto reparte la UEFA en la Champions League 2026/27: lo que cobra un club solo por participar, por cada victoria y por cada ronda. Solo cifras oficiales de la UEFA.",
            "Quanto distribuisce la UEFA in Champions League 2026/27: quanto prende un club solo per partecipare, per ogni vittoria e per ogni turno. Solo cifre ufficiali UEFA.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "La UEFA paga a los clubes de tres formas. Una parte fija por estar, igual para todos. Otra por ganar partidos y pasar rondas. Y una tercera, 853 millones, que depende de lo que valen los derechos de TV de cada país y de los resultados europeos de los últimos años: por eso un club grande cobra más aunque gane lo mismo. El bote total es enorme.",
            "La UEFA paga i club in tre modi. Una parte fissa per esserci, uguale per tutti. Un'altra per le partite vinte e i turni superati. E una terza, 853 milioni, che dipende da quanto valgono i diritti TV di ogni Paese e dai risultati europei degli ultimi anni: per questo un club grande prende di più anche se vince uguale. Il montepremi totale è enorme.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { v: "18,62 mln €", l: t("Solo por participar", "Solo per partecipare"), c: "#60a5fa" },
          { v: "2,1 mln €", l: t("Por cada victoria", "Per ogni vittoria"), c: "#34d399" },
          { v: "2.467 M€", l: t("Reparte la UEFA (total)", "Distribuisce la UEFA (totale)"), c: "#a78bfa" },
        ].map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-lg md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {/* Por partido: es LA búsqueda («cuanto se gana por partido ganado en champions»). */}
      <section className="mt-8 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">⚽ {t("¿Cuánto se gana por partido ganado?", "Quanto si guadagna per ogni partita vinta?")}</h2>
        <p className="text-sm text-muted">
          {t(
            "2,1 millones de euros por cada victoria en la fase liga. Un empate, 700.000 €. Una derrota, nada. Son 8 partidos: quien los gana todos se lleva 16,8 millones. Desde las eliminatorias ya no se cobra por partido: se cobra por pasar de ronda.",
            "2,1 milioni di euro per ogni vittoria nella fase campionato. Un pareggio, 700.000 €. Una sconfitta, niente. Le partite sono 8: chi le vince tutte prende 16,8 milioni. Dagli scontri diretti non si prende più a partita: si prende a turno superato.",
          )}
        </p>
      </section>

      {/* Fase liga */}
      <section className="mt-8 glass p-5">
        <h2 className="text-lg font-semibold mb-2">💶 {t("La fase liga (36 clubes)", "La fase campionato (36 club)")}</h2>
        <p className="text-sm text-muted">
          {t(
            "Cada club recibe 18,62 mln € solo por entrar. Y luego, 2,1 mln € más por cada victoria y 700.000 € por cada empate. Y un bono por la clasificación final de la fase liga: desde unos 275.000 € (último) hasta unos 9,9 mln € (primero), y sube un poco con cada empate. Los 8 primeros suman otros 2 mln € y los puestos del 9 al 16, 1 mln €.",
            "Ogni club riceve 18,62 mln € solo per entrare. In più, 2,1 mln € per ogni vittoria e 700.000 € per ogni pareggio. E un bonus in base alla classifica finale della fase campionato: da circa 275.000 € (ultimo) a circa 9,9 mln € (primo), e sale un po' con ogni pareggio. Le prime 8 prendono altri 2 mln € e quelle dal 9° al 16° posto 1 mln €.",
          )}
        </p>
      </section>

      {/* Premios por fase eliminatoria */}
      <section className="mt-8">
        <h2 className="text-lg md:text-xl font-semibold">🏆 {t("Cuánto gana en cada ronda", "Quanto guadagna in ogni turno")}</h2>
        <p className="text-[11px] text-cyan/70 mb-4">{t("Bono de la UEFA por avanzar en la eliminatoria (se suma a la fase liga).", "Bonus UEFA per avanzare negli scontri diretti (si somma alla fase campionato).")}</p>
        <ol className="space-y-1.5">
          {STAGES.map((p) => (
            <li key={p.tier} className="glass flex items-center gap-3 px-3 py-2.5">
              <span className="tabular text-[11px] text-muted w-16 shrink-0">{p.tier}</span>
              <span className="flex-1 min-w-0">
                <span className="block truncate font-medium">{it ? p.it : p.es}</span>
                <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-violet" style={{ width: `${Math.max(8, (p.amount / max) * 100)}%` }} />
                </span>
              </span>
              <span className="tabular text-sm font-semibold text-[#60a5fa] shrink-0">{eur(p.amount, it)}</span>
            </li>
          ))}
        </ol>
        <p className="text-[11px] text-muted mt-3">{t("Importes previstos para 2026/27: la UEFA los confirma al final, según lo que ingrese. Fuente: ", "Importi previsti per il 2026/27: la UEFA li conferma alla fine, in base agli incassi. Fonte: ")}
          <a href={CIRCULAR} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("UEFA, circular 48/2026 (13/07/2026)", "UEFA, circolare 48/2026 (13/07/2026)")}</a>.
        </p>
      </section>

      <ShareBar className="mt-6" text={t("🏆 En la Champions 2026/27 un club gana 18,62 mln € solo por participar, 2,1 mln € por victoria y hasta 25 mln € por ganar la final. 👀 Cifras oficiales UEFA", "🏆 In Champions 2026/27 un club guadagna 18,62 mln € solo per partecipare, 2,1 mln € a vittoria e fino a 25 mln € vincendo la finale. 👀 Cifre ufficiali UEFA")} />

      {/* nuevo formato */}
      <section className="mt-10 glass p-5">
        <h2 className="text-lg font-semibold mb-2">📈 {t("Cuánto reparte la UEFA en total", "Quanto distribuisce la UEFA in totale")}</h2>
        <p className="text-sm text-muted">
          {t(
            "Desde 2024/25 la Champions tiene 36 clubes y una «fase liga» única (antes eran 32 en grupos). El bote es de 2.467 millones de euros para la Champions y la Supercopa de Europa, de un total de 3.317 millones que la UEFA reparte entre todas sus competiciones.",
            "Dal 2024/25 la Champions ha 36 club e un'unica «fase campionato» (prima erano 32 a gironi). Il montepremi è di 2.467 milioni di euro per la Champions e la Supercoppa europea, su un totale di 3.317 milioni che la UEFA distribuisce tra tutte le sue competizioni.",
          )}
        </p>
      </section>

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
        <Link href={it ? "/premi-europei/" : "/eurocopa/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("🏆 Los premios de la Eurocopa →", "🏆 I premi degli Europei →")}
        </Link>
        <Link href={it ? "/calcio/" : "/futbol/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Los clubes (LaLiga, Serie A)", "I club (LaLiga, Serie A)")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function ChampionsClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
