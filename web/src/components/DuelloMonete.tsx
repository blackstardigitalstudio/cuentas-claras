"use client";

// Il duello delle monete: due città, una domanda, tocchi quella che secondo te ha la
// cifra più alta e le monete cadono in scala. Regole in lib/gioco.ts, fisica in
// lib/monete.ts, testi in app/juego-dinero-publico/testi.ts.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import GIOCO from "@/data/gioco.json";
import { Monete } from "@/lib/monete";
import {
  DUELLI, PERCORSO, duelli, leggi, numeroDiOggi, salva, valoreMoneta, vincitore,
  type CittaGioco, type Duello, type Memoria, type Paese,
} from "@/lib/gioco";
import { DOMANDA, SPIEGA, UNITA, VOTO, cifra, racconto } from "@/app/juego-dinero-publico/testi";

const CITTA = GIOCO as Record<Paese, CittaGioco[]>;
const SITO = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Una scheda lasciata aperta ieri: quando si torna a guardarla, il giorno si ricalcola.
const quandoTorna = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  window.addEventListener("pageshow", cb);
  return () => {
    document.removeEventListener("visibilitychange", cb);
    window.removeEventListener("pageshow", cb);
  };
};
/** Numero del duello di oggi; 0 nell'HTML statico e durante l'idratazione: il giorno lo sa solo il telefono. */
const useGiorno = () => useSyncExternalStore(quandoTorna, () => numeroDiOggi(new Date()), () => 0);

const movimentoRidotto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** true = indovinata, false = sbagliata, null = ancora da giocare. */
function MonetaIcona({ presa, className = "h-9 w-9" }: { presa: boolean | null; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {presa === null && <circle cx="16" cy="16" r="14.5" fill="none" stroke="#5a678f" strokeWidth="1.5" strokeDasharray="3 3" />}
      {presa === false && (
        <>
          <circle cx="16" cy="16" r="14.5" fill="#232c4d" stroke="#5a678f" strokeWidth="1.5" />
          <path d="m11.5 11.5 9 9m0-9-9 9" stroke="#a9b5dc" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {presa && (
        <>
          <circle cx="16" cy="16" r="14.5" fill="#fbbf24" stroke="#8a5a0b" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="10.5" fill="#f0a91b" stroke="#c77f0a" />
          <path d="M20.5 11.6a5.6 5.6 0 1 0 0 8.8M9.6 14.6h7M9.6 17.4h7" fill="none" stroke="#7a4e06" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

const Spunta = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);

/** Riquadro con la stessa altezza del gioco: la pagina non salta quando si accende. */
function Attesa({ it }: { it: boolean }) {
  return (
    <div className="min-h-[560px]">
      <p className="text-sm text-muted">{it ? "Preparo le monete di oggi…" : "Preparando las monedas de hoy…"}</p>
      <div className="mt-4 h-[clamp(270px,40svh,380px)] rounded-[20px] border border-[var(--panel-border)] bg-[var(--bg-2)]" />
    </div>
  );
}

export default function DuelloMonete() {
  const { locale } = useLocale();
  const giorno = useGiorno();
  if (!giorno) return <Attesa it={locale === "it"} />;
  return <Partita key={`${locale}-${giorno}`} paese={locale} giorno={giorno} />;
}

// La risposta toccata in home viaggia in sessionStorage (e non nell'indirizzo: durante il
// cambio pagina di Next l'URL nuovo non è ancora pronto al primo disegno).
const CHIAVE_SCELTA = "cc-duello-scelta";
function sceltaDallaHome(p: Paese, giorno: number): 0 | 1 | null {
  try {
    const v = window.sessionStorage.getItem(CHIAVE_SCELTA);
    if (v === `${p}-${giorno}-0`) return 0;
    if (v === `${p}-${giorno}-1`) return 1;
  } catch {}
  return null;
}

type Fase = "scelta" | "caduta" | "verdetto" | "fine";

function Partita({ paese, giorno }: { paese: Paese; giorno: number }) {
  const it = paese === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  // Allenamento: null = duelli di oggi; un numero = seme a caso, non conta per la serie.
  const [seme, setSeme] = useState<number | null>(null);
  const [mazzo, setMazzo] = useState<Duello[]>(() => duelli(paese, CITTA[paese], giorno));
  const [memoria, setMemoria] = useState<Memoria>(() => leggi(paese));

  // Dalla home si arriva con la risposta già data: si parte con le monete che cadono.
  const [avvio] = useState(() => {
    const m = leggi(paese);
    const risposte = m.giorno === giorno ? m.risposte : [];
    return { risposte, scelta: risposte.length === 0 ? sceltaDallaHome(paese, giorno) : null };
  });
  const [risposte, setRisposte] = useState<boolean[]>(() =>
    avvio.scelta === null ? avvio.risposte : [avvio.scelta === vincitore(mazzo[0])],
  );
  const [scelta, setScelta] = useState<0 | 1 | null>(avvio.scelta);
  const [fase, setFase] = useState<Fase>(avvio.scelta !== null ? "caduta" : avvio.risposte.length >= DUELLI ? "fine" : "scelta");
  const [indice, setIndice] = useState(avvio.scelta !== null ? 0 : Math.min(avvio.risposte.length, DUELLI - 1));
  const [cadute, setCadute] = useState<[number, number]>([0, 0]);

  const tela = useRef<HTMLCanvasElement>(null);
  const motore = useRef<Monete | null>(null);
  const avanti = useRef<HTMLButtonElement>(null);
  const domanda = useRef<HTMLHeadingElement>(null);

  const d = mazzo[indice];
  const valori: [number, number] = [d.a[d.m]!, d.b[d.m]!];
  const moneta = valoreMoneta(Math.max(...valori));
  const nA = Math.round(valori[0] / moneta);
  const nB = Math.round(valori[1] / moneta);
  const vince = vincitore(d);
  const inGioco = fase !== "fine";

  useEffect(() => {
    // Vale una volta sola: tornando qui più tardi non deve rispondere da sola.
    try {
      window.sessionStorage.removeItem(CHIAVE_SCELTA);
    } catch {}
  }, []);

  useEffect(() => {
    if (!inGioco || !tela.current) return;
    const m = new Monete(tela.current);
    motore.current = m;
    return () => {
      m.distruggi();
      motore.current = null;
    };
  }, [inGioco]);

  // Le risposte di oggi si salvano appena date: se chiudi e torni, riparti da lì.
  useEffect(() => {
    if (seme === null && risposte.length) salva(paese, giorno, risposte);
  }, [risposte, seme, paese, giorno]);

  useEffect(() => {
    if (fase !== "caduta") return;
    motore.current?.versa([nA, nB], movimentoRidotto(), (n) => setCadute((v) => (v[0] === n[0] && v[1] === n[1] ? v : n)), () => setFase("verdetto"));
  }, [fase, nA, nB]);

  useEffect(() => {
    if (fase !== "verdetto") return;
    avanti.current?.focus({ preventScroll: true });
    avanti.current?.scrollIntoView({ block: "nearest", behavior: movimentoRidotto() ? "auto" : "smooth" });
  }, [fase]);

  const tocca = (i: 0 | 1) => {
    if (fase === "verdetto") return movimentoRidotto() ? undefined : motore.current?.scuoti(i);
    if (fase !== "scelta") return;
    setScelta(i);
    setRisposte([...risposte, i === vince]);
    setFase("caduta");
  };

  const prossimo = () => {
    setScelta(null);
    setCadute([0, 0]);
    if (indice + 1 >= DUELLI) {
      setMemoria(leggi(paese));
      return setFase("fine");
    }
    motore.current?.apri(movimentoRidotto());
    setIndice(indice + 1);
    setFase("scelta");
    domanda.current?.focus({ preventScroll: true });
  };

  const allenati = useCallback(() => {
    const s = 1_000_000 + Math.floor(Math.random() * 1e9);
    setSeme(s);
    setMazzo(duelli(paese, CITTA[paese], s));
    setRisposte([]);
    setIndice(0);
    setScelta(null);
    setCadute([0, 0]);
    setFase("scelta");
    // La domanda compare solo dopo questo ridisegno.
    requestAnimationFrame(() => domanda.current?.focus());
  }, [paese]);

  if (fase === "fine")
    return <Fine paese={paese} giorno={giorno} risposte={risposte} mazzo={mazzo} memoria={memoria} allenamento={seme !== null} onAncora={allenati} />;

  const giusto = scelta === vince;
  const finito = fase === "verdetto";

  return (
    <div className="min-h-[560px]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {seme === null ? t(`Duelo ${indice + 1} de ${DUELLI}`, `Duello ${indice + 1} di ${DUELLI}`) : t(`Entrenamiento, ${indice + 1} de ${DUELLI}`, `Allenamento, ${indice + 1} di ${DUELLI}`)}
        </p>
        <span className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: DUELLI }, (_, i) => (
            // Il risultato del duello in corso si accende solo quando le monete hanno finito.
            <MonetaIcona key={i} className="h-5 w-5" presa={i < indice || (i === indice && finito) ? risposte[i] : null} />
          ))}
        </span>
      </div>

      <h2 ref={domanda} tabIndex={-1} className="mt-2 text-[22px] leading-tight sm:text-3xl font-bold text-balance outline-none">
        {DOMANDA[paese][d.m]}
      </h2>
      <p className="mt-1.5 text-sm text-muted">{SPIEGA[paese][d.m]}</p>

      <div className="duello-vaso relative mt-4 grid grid-cols-2 overflow-hidden rounded-[20px] border border-[var(--panel-border)] h-[clamp(270px,40svh,380px)]">
        <canvas ref={tela} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        {([d.a, d.b] as const).map((c, i) => {
          const suo = scelta === i;
          const stato = !finito ? (suo ? "suo" : "") : vince === i ? "vince" : suo ? "perde" : "";
          const euro = finito ? valori[i] : Math.min(cadute[i] * moneta, valori[i]);
          return (
            <button
              key={`${indice}-${c.s}`}
              type="button"
              onClick={() => tocca(i as 0 | 1)}
              aria-disabled={fase !== "scelta"}
              data-stato={stato}
              className="duello-lato relative flex min-w-0 flex-col items-center px-2 pt-3.5 text-center"
            >
              <span className="duello-nome max-w-full text-[17px] leading-tight sm:text-2xl font-bold text-balance [overflow-wrap:anywhere]">{c.n}</span>
              <span className="duello-nome mt-0.5 text-xs sm:text-sm text-muted">
                {cifra(c.p)} {t("vecinos", "abitanti")}
              </span>
              {fase === "scelta" ? (
                <span className="duello-invito mt-auto mb-5 inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-semibold">
                  {t("Esta", "Questa")}
                </span>
              ) : (
                <span className="duello-nome mt-1.5 flex items-center gap-1 tabular text-lg sm:text-3xl font-semibold text-amber" aria-hidden={!finito}>
                  {finito && vince === i && <Spunta />}
                  {cifra(euro)} €
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-3 min-h-[148px]">
        {fase === "scelta" ? (
          <p className="text-sm text-muted">{t("Toca la ciudad que creas. Luego caen las monedas.", "Tocca la città che pensi tu. Poi cadono le monete.")}</p>
        ) : (
          <p className="text-xs text-muted">
            {t(`Cada moneda ${moneta === 1 ? "es" : "son"} ${cifra(moneta)} € ${UNITA.es[d.m]}.`, `Ogni moneta vale ${cifra(moneta)} € ${UNITA.it[d.m]}.`)}
          </p>
        )}
        <div aria-live="polite">
          {finito && (
            <div className="duello-entra">
              <p className="mt-2 text-lg font-bold" style={{ color: giusto ? "var(--green)" : "var(--magenta)" }}>
                {giusto ? t("¡Acertaste!", "Hai indovinato!") : t("Esta vez no.", "Stavolta no.")}
              </p>
              <p className="mt-0.5 text-[15px] leading-snug text-fg/90 text-pretty">{racconto(paese, d)}</p>
            </div>
          )}
        </div>
        {finito && (
          <button ref={avanti} type="button" onClick={prossimo} className="duello-avanti mt-3 w-full sm:w-auto min-h-[50px] rounded-full px-8 text-base font-bold scroll-mb-4">
            {indice + 1 < DUELLI ? t("Siguiente duelo", "Prossimo duello") : t("Ver mi resultado", "Vedi il risultato")}
          </button>
        )}
      </div>
    </div>
  );
}

function Fine({ paese, giorno, risposte, mazzo, memoria, allenamento, onAncora }: {
  paese: Paese; giorno: number; risposte: boolean[]; mazzo: Duello[]; memoria: Memoria; allenamento: boolean; onAncora: () => void;
}) {
  const it = paese === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const presi = risposte.filter(Boolean).length;
  const [copiato, setCopiato] = useState(false);
  const titolo = useRef<HTMLHeadingElement>(null);
  useEffect(() => titolo.current?.focus({ preventScroll: true }), []);

  const url = `${SITO}${PERCORSO[paese]}`;
  const testo = [
    t(`El duelo de las monedas n.º ${giorno}: ${presi}/${DUELLI}`, `Il duello delle monete n. ${giorno}: ${presi}/${DUELLI}`),
    risposte.map((r) => (r ? "🟡" : "⚫")).join(""),
    t("¿Cuántas aciertas tú?", "Tu quante ne indovini?"),
  ].join("\n");

  const condividi = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: testo, url });
      } catch {} // annullato da chi gioca
      return;
    }
    try {
      await navigator.clipboard.writeText(`${testo}\n${url}`);
      setCopiato(true);
      setTimeout(() => setCopiato(false), 2200);
    } catch {}
  };

  return (
    <div className="min-h-[560px]">
      <div className="flex gap-2" aria-hidden="true">
        {risposte.map((r, i) => (
          <span key={i} className="duello-moneta" style={{ "--i": i } as React.CSSProperties}><MonetaIcona presa={r} className="h-11 w-11 sm:h-14 sm:w-14" /></span>
        ))}
      </div>
      <h2 ref={titolo} tabIndex={-1} className="mt-4 text-3xl sm:text-4xl font-bold outline-none">
        {t(`${presi} de ${DUELLI}`, `${presi} su ${DUELLI}`)}
      </h2>
      <p className="mt-1.5 text-base text-fg/90 text-pretty">
        {allenamento ? t("Esto era entrenamiento: no cuenta para tu racha.", "Questo era allenamento: non conta per la tua serie.") : VOTO[paese][presi]}
      </p>
      {!allenamento && memoria.serie > 1 && (
        <p className="mt-1 text-sm text-amber">
          {t(`Llevas ${memoria.serie} días seguidos jugando.`, `Giochi da ${memoria.serie} giorni di fila.`)}
          {memoria.record > memoria.serie && <span className="text-muted"> {t(`Tu récord: ${memoria.record}.`, `Il tuo record: ${memoria.record}.`)}</span>}
        </p>
      )}

      <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
        {!allenamento && (
          <>
            <button type="button" onClick={condividi} className="duello-avanti min-h-[50px] rounded-full px-7 text-base font-bold">
              {copiato ? t("Copiado, ya puedes pegarlo", "Copiato, ora incollalo") : t("Reta a un amigo", "Sfida un amico")}
            </button>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${testo}\n${url}`)}`} target="_blank" rel="noopener noreferrer" className="duello-altro min-h-[50px] rounded-full px-7 text-base font-semibold inline-flex items-center justify-center">
              WhatsApp
            </a>
          </>
        )}
        <button type="button" onClick={onAncora} className="duello-altro min-h-[50px] rounded-full px-7 text-base font-semibold">
          {allenamento ? t("Otros cinco", "Altri cinque") : t("Seguir entrenando", "Continua ad allenarti")}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">{t("Mañana salen cinco duelos nuevos.", "Domani escono cinque duelli nuovi.")}</p>

      <h3 className="mt-8 text-lg font-bold">{t("Las cuentas de esta partida, una a una", "I conti di questa partita, uno per uno")}</h3>
      <ul className="mt-2 divide-y divide-[var(--panel-border)]">
        {mazzo.map((d, i) => {
          const v = vincitore(d);
          return (
            <li key={i} className="py-3 flex gap-3">
              <MonetaIcona presa={risposte[i]} className="h-6 w-6 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">
                  {DOMANDA[paese][d.m]}
                  <span className="sr-only"> {risposte[i] ? t("Acertada.", "Indovinata.") : t("Fallada.", "Sbagliata.")}</span>
                </p>
                {([d.a, d.b] as const).map((c, j) => (
                  <Link key={c.s} href={`/${paese}/${c.s}/`} className={`flex min-h-[44px] items-center justify-between gap-3 underline decoration-[var(--panel-border)] underline-offset-4 hover:decoration-cyan ${v === j ? "font-semibold text-fg" : "text-fg/80"}`}>
                    <span className="min-w-0">{c.n}</span>
                    <span className="tabular shrink-0">{cifra(c[d.m]!)} €{v === j && <span className="sr-only"> {t("(la más alta)", "(la più alta)")}</span>}</span>
                  </Link>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Invito in home: il primo duello di oggi, già giocabile. Toccando si va al gioco con la risposta data. */
export function InvitoDuello() {
  const { locale } = useLocale();
  const giorno = useGiorno();
  return (
    <section className="duello-vaso rounded-[20px] border border-[var(--panel-border)] p-4 sm:p-6 min-h-[248px] sm:min-h-[212px]">
      {giorno > 0 && <InvitoOggi key={`${locale}-${giorno}`} paese={locale} giorno={giorno} />}
    </section>
  );
}

function InvitoOggi({ paese, giorno }: { paese: Paese; giorno: number }) {
  const it = paese === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const [{ d, fatte, prese }] = useState(() => {
    const m = leggi(paese);
    const r = m.giorno === giorno ? m.risposte : [];
    return { d: duelli(paese, CITTA[paese], giorno)[0], fatte: r.length, prese: r.filter(Boolean).length };
  });
  const href = PERCORSO[paese];

  if (fatte > 0)
    return (
      <div className="flex min-h-[214px] sm:min-h-[162px] flex-col items-start justify-center">
        <h2 className="text-xl sm:text-3xl font-bold text-balance">
          {fatte >= DUELLI ? t(`Hoy has acertado ${prese} de ${DUELLI}`, `Oggi ne hai indovinate ${prese} su ${DUELLI}`) : t("Tienes un duelo a medias", "Hai un duello a metà")}
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          {fatte >= DUELLI ? t("Mañana salen cinco duelos nuevos.", "Domani escono cinque duelli nuovi.") : t(`Te quedan ${DUELLI - fatte} de ${DUELLI}.`, `Te ne mancano ${DUELLI - fatte} su ${DUELLI}.`)}
        </p>
        <Link href={href} className="duello-avanti mt-4 inline-flex min-h-[48px] items-center rounded-full px-6 text-base font-bold">
          {fatte >= DUELLI ? t("Ver el resultado o entrenar", "Vedi il risultato o allenati") : t("Seguir jugando", "Continua a giocare")}
        </Link>
      </div>
    );

  return (
    <>
      <h2 className="text-xl sm:text-3xl font-bold leading-tight text-balance">{DOMANDA[paese][d.m]}</h2>
      <p className="mt-1.5 text-sm text-muted">{t("Toca una y mira cómo caen las monedas. Cinco duelos nuevos cada día.", "Toccane una e guarda cadere le monete. Cinque duelli nuovi ogni giorno.")}</p>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4">
        {([d.a, d.b] as const).map((c, i) => (
          <Link
            key={c.s}
            href={href}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey) return; // apre un'altra scheda
              try {
                window.sessionStorage.setItem(CHIAVE_SCELTA, `${paese}-${giorno}-${i}`);
              } catch {}
            }}
            className="duello-carta flex min-h-[84px] min-w-0 flex-col items-center justify-center rounded-2xl px-2 py-3 text-center">
            <span className="max-w-full text-[17px] leading-tight sm:text-2xl font-bold text-balance [overflow-wrap:anywhere]">{c.n}</span>
            <span className="mt-0.5 text-xs text-muted">{cifra(c.p)} {t("vecinos", "abitanti")}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
