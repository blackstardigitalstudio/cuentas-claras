"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import Mascot from "./Mascot";

// Claro NO solo saluda: al hacer clic abre un panel de AYUDA con acciones que
// hacen cosas de verdad (te resalta la explicación, abre el desglose, te lleva
// al buscador) y responde a las dudas de esa página. Bilingüe ES/IT.

type Lang = "es" | "it";
type Item = { icon: string; label: string; answer?: string; act?: () => void };

const TOUR: Record<Lang, string[]> = {
  it: [
    "Ciao! Sono Claro 👋 Ti faccio fare un giro velocissimo, dura un attimo.",
    "Cerca la tua città nella barra qui sopra 🔎 e vedrai i suoi conti veri.",
    "Non capisci un numero? Clicca su di me quando vuoi: ti spiego io, facile facile.",
    "Qui è tutto ufficiale e verificato. Buona esplorazione! 🎉",
  ],
  es: [
    "¡Hola! Soy Claro 👋 Te hago un tour rapidísimo, dura un momento.",
    "Busca tu ciudad en la barra de arriba 🔎 y verás sus cuentas reales.",
    "¿No entiendes un número? Haz clic en mí cuando quieras: te lo explico yo, muy fácil.",
    "Aquí todo es oficial y verificado. ¡Buena exploración! 🎉",
  ],
};

// Estado del navegador leído con useSyncExternalStore: en el servidor (y al
// hidratar) Claro está oculto y en español, igual que el HTML estático; justo
// después React lo pinta con el valor real. Sin setState dentro de efectos.
const offListeners = new Set<() => void>();
const subscribeOff = (cb: () => void) => {
  offListeners.add(cb);
  window.addEventListener("storage", cb);
  return () => { offListeners.delete(cb); window.removeEventListener("storage", cb); };
};
const readOff = () => { try { return window.localStorage.getItem("cc-mascot-off") === "1"; } catch { return false; } };
const subscribeLang = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => obs.disconnect();
};
const readLang = (): Lang => (document.documentElement.lang === "it" ? "it" : "es");
const MOBILE_Q = "(max-width: 640px)";
const yes = () => true;
const esLang = (): Lang => "es";

export default function MascotGuide() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang = useSyncExternalStore(subscribeLang, readLang, esLang);
  const hidden = useSyncExternalStore(subscribeOff, readOff, yes);
  // El panel recuerda en qué página se abrió: al cambiar de página se cierra solo.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null);
  // Móvil, home, primera visita: una burbuja pequeña sobre Claro (nunca el tour
  // entero encima de los contenidos).
  const [peekAt, setPeekAt] = useState<string | null>(null);
  const peek = peekAt === pathname && !open;
  const [hop, setHop] = useState(false);
  const [tourStep, setTourStep] = useState(-1);
  const [ans, setAns] = useState(-1);

  // El panel se abre solo ÚNICAMENTE en la home y en pantallas grandes (el tour,
  // la primera vez). En el móvil o en otras páginas Claro espera a que lo toques.
  useEffect(() => {
    if (hidden) return;
    let tourDone = false;
    try { tourDone = window.localStorage.getItem("cc-mascot-tour-done") === "1"; } catch {}
    const onHome = window.location.pathname === "/" || window.location.pathname === "";
    if (tourDone || !onHome) return;
    const home = window.location.pathname || "/";
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => {
      if (window.matchMedia(MOBILE_Q).matches) {
        setPeekAt(home);
        try { window.localStorage.setItem("cc-mascot-tour-done", "1"); } catch {}
        timers.push(setTimeout(() => setPeekAt(null), 7000));
      } else {
        setTourStep(0);
        setOpenAt(home);
      }
    }, 1600));
    return () => timers.forEach(clearTimeout);
  }, [hidden]);

  const doHop = () => { setHop(true); setTimeout(() => setHop(false), 620); };
  const toggle = () => { setOpen(!open); setPeekAt(null); setAns(-1); doHop(); };
  const endTour = () => { setTourStep(-1); try { window.localStorage.setItem("cc-mascot-tour-done", "1"); } catch {} };
  const nextTour = () => { doHop(); if (tourStep + 1 < TOUR[lang].length) setTourStep((s) => s + 1); else endTour(); };
  const turnOff = () => {
    setOpen(false);
    try { window.localStorage.setItem("cc-mascot-off", "1"); } catch {}
    offListeners.forEach((cb) => cb());
  };

  // --- acciones que HACEN cosas ---
  const flash = (el: Element | null) => {
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("cc-flash");
    setTimeout(() => el.classList.remove("cc-flash"), 3200);
    setOpen(false);
  };
  const goExplainer = () => flash(document.querySelector('[data-claro="explainer"]'));
  const openDetail = () => { const d = document.querySelector('[data-claro="detail"]') as HTMLDetailsElement | null; if (d) d.open = true; flash(d); };
  const goSearch = () => { const s = document.querySelector('[data-claro="search"]') as HTMLInputElement | null; if (s) { s.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => s.focus(), 450); } setOpen(false); };
  const nav = (href: string) => { setOpen(false); router.push(href); };

  const it = lang === "it";
  // Todas las llamadas están en orden (italiano, español).
  const T = (itx: string, es: string) => (it ? itx : es);

  // Ogni tema ha due indirizzi (spagnolo e italiano): qui li riconosciamo entrambi,
  // altrimenti sulle pagine italiane Claro diventerebbe generico e inutile.
  const is = (...prefixes: string[]) => prefixes.some((p) => pathname.startsWith(p));

  const intro = (): string => {
    if (/^\/(es|it)\/[^/]+/.test(pathname)) return T("Questa è la scheda della tua città. Posso spiegarti i numeri:", "Esta es la ficha de tu ciudad. Puedo explicarte los números:");
    if (is("/deuda", "/debito-pubblico")) return T("Il debito, spiegato:", "La deuda, explicada:");
    if (is("/sueldos-alcaldes", "/stipendi-sindaci")) return T("Gli stipendi dei sindaci, spiegati:", "Los sueldos de los alcaldes, explicados:");
    if (is("/cuanto-cobra-un-senador", "/quanto-guadagna-un-senatore-in-spagna")) return T("Lo stipendio di un senatore, spiegato:", "El sueldo de un senador, explicado:");
    if (is("/cuanto-gana-un-diputado", "/quanto-guadagna-un-deputato")) return T("Lo stipendio di un deputato, spiegato:", "El sueldo de un diputado, explicado:");
    if (is("/cuanto-cobra-un-ministro", "/quanto-guadagna-un-ministro")) return T("Lo stipendio di ministri e premier, spiegato:", "El sueldo de ministros y presidente, explicado:");
    if (is("/cuanto-cobra-un-partido-por-voto", "/quanto-costano-le-elezioni")) return T("I soldi delle elezioni, spiegati:", "El dinero de las elecciones, explicado:");
    if (is("/subvenciones-partidos-politicos", "/due-per-mille-partiti")) return T("I soldi pubblici ai partiti, spiegati:", "El dinero público de los partidos, explicado:");
    if (is("/cuanto-cuesta-el-carnaval", "/quanto-costa-il-carnevale")) return T("I soldi del Carnevale, spiegati:", "El dinero del Carnaval, explicado:");
    if (is("/sueldos-politicos", "/stipendi-politici")) return T("Gli stipendi dei politici, spiegati:", "Los sueldos de los políticos, explicados:");
    if (is("/sueldos-profesiones", "/stipendi-professioni")) return T("Gli stipendi dei mestieri pubblici:", "Los sueldos de las profesiones públicas:");
    if (is("/fondos-europeos", "/fondi-europei-pnrr")) return T("I soldi dell'Europa, spiegati:", "El dinero de Europa, explicado:");
    if (is("/ranking")) return T("La classifica di spesa, spiegata:", "El ranking de gasto, explicado:");
    if (is("/records", "/record-soldi-pubblici")) return T("I record dei soldi pubblici:", "Los récords del dinero público:");
    if (is("/stipendi-motogp", "/sueldos-motogp")) return T("I soldi della MotoGP:", "El dinero de MotoGP:");
    if (is("/jugadores", "/soldi-giocatori")) return T("I soldi dei giocatori:", "El dinero de los jugadores:");
    if (is("/futbol", "/calcio", "/champions-league", "/premi-", "/eurocopa", "/mundial-2026")) return T("I soldi del calcio, spiegati:", "El dinero del fútbol, explicado:");
    if (is("/escandalos", "/scandali-soldi-pubblici")) return T("Gli scandali sui soldi pubblici:", "Los escándalos del dinero público:");
    if (is("/bulos", "/bufale-soldi-pubblici")) return T("Le bufale, smontate:", "Los bulos, desmontados:");
    return T("Ciao! Come posso aiutarti?", "¡Hola! ¿En qué te ayudo?");
  };

  const items = (): Item[] => {
    const debtA = T("È come il mutuo di casa: soldi che il comune ha preso in prestito e deve ancora restituire. Un po' è normale, il problema è quando è troppo.", "Es como la hipoteca: dinero que el ayuntamiento pidió prestado y aún debe devolver. Algo es normal; el problema es cuando es demasiada.");
    if (/^\/(es|it)\/[^/]+/.test(pathname)) return [
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
      { icon: "📊", label: T("Apri il dettaglio dei conti", "Abre el desglose completo"), act: openDetail },
      { icon: "🏦", label: T("Cos'è il «debito»?", "¿Qué es la «deuda»?"), answer: debtA },
      { icon: "🔎", label: T("Cerca un'altra città", "Buscar otra ciudad"), act: () => nav("/") },
    ];
    if (is("/deuda", "/debito-pubblico")) return [
      { icon: "🏦", label: T("Cos'è il debito?", "¿Qué es la deuda?"), answer: debtA },
      { icon: "❓", label: T("Perché alcune città hanno 0 debito?", "¿Por qué hay ciudades sin deuda?"), answer: T("Molti comuni non hanno prestiti in corso, soprattutto i piccoli. Avere 0 debito è un buon segno.", "Muchos ayuntamientos no tienen préstamos pendientes, sobre todo los pequeños. Tener 0 deuda es buena señal.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/sueldos-alcaldes", "/stipendi-sindaci")) return [
      { icon: "💰", label: T("Perché i sindaci guadagnano diverso?", "¿Por qué cobran distinto?"), answer: T("Lo stipendio dipende per legge dalla dimensione del comune. Nei paesi piccoli spesso è 0 o pochi euro; nelle grandi città è più alto.", "El sueldo depende por ley del tamaño del municipio. En pueblos pequeños suele ser 0 o poco; en grandes ciudades es más alto.") },
      { icon: "✂️", label: T("Perché a volte è dimezzato?", "¿Por qué a veces es la mitad?"), answer: T("Se il sindaco è un lavoratore dipendente e non si mette in aspettativa, per legge l'indennità viene ridotta del 50%.", "Si el alcalde sigue con su trabajo y no pide excedencia, por ley la retribución se reduce a la mitad.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    const rimborsoA = T("Lo stipendio è la base, e su quello si pagano le tasse. I rimborsi per le spese (la diaria in Italia, l'indemnización in Spagna) sono a parte: servono per le spese del mandato.", "El sueldo es la base, y por él se paga IRPF. Las ayudas para gastos (la indemnización en España, la diaria en Italia) van aparte: son para los gastos del cargo.");
    if (is("/cuanto-cobra-un-senador", "/quanto-guadagna-un-senatore-in-spagna")) return [
      { icon: "🧾", label: T("È stipendio o rimborso?", "¿Es sueldo o ayuda para gastos?"), answer: rimborsoA },
      { icon: "📍", label: T("Perché chi viene da fuori Madrid prende di più?", "¿Por qué cobra más el de fuera de Madrid?"), answer: T("Perché deve vivere a Madrid lontano da casa. Per questo il rimborso spese è più alto per chi è eletto fuori Madrid.", "Porque tiene que vivir en Madrid lejos de su casa. Por eso la ayuda para gastos es más alta para quien viene de fuera.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/cuanto-gana-un-diputado", "/quanto-guadagna-un-deputato")) return [
      { icon: "🧾", label: T("È stipendio o rimborso?", "¿Es sueldo o ayuda para gastos?"), answer: rimborsoA },
      { icon: "💶", label: T("Lordo o netto?", "¿Bruto o neto?"), answer: T("Il lordo è prima delle tasse. Il netto è quello che arriva davvero in tasca: dipende dalle tasse di ognuno.", "El bruto es antes de impuestos. El neto es lo que llega de verdad al bolsillo: depende del IRPF de cada uno.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/cuanto-cobra-un-ministro", "/quanto-guadagna-un-ministro")) return [
      { icon: "🏛️", label: T("Chi decide questo stipendio?", "¿Quién decide este sueldo?"), answer: T("Lo fissa la legge, non il ministro. E viene pubblicato: in Spagna sul Portale della Trasparenza, in Italia dal Governo.", "Lo fija la ley, no el ministro. Y se publica: en España en el Portal de Transparencia, en Italia lo publica el Gobierno.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/cuanto-cobra-un-partido-por-voto", "/quanto-costano-le-elezioni")) return [
      { icon: "🗳️", label: T("Perché un partito prende soldi per ogni voto?", "¿Por qué cobra un partido por cada voto?"), answer: T("In Spagna lo Stato paga ai partiti una parte delle spese della campagna: tanto per seggio e tanto per voto. In Italia i rimborsi elettorali sono stati aboliti.", "En España el Estado paga a los partidos una parte de los gastos de campaña: tanto por escaño y tanto por voto. En Italia los reembolsos electorales se abolieron.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/subvenciones-partidos-politicos", "/due-per-mille-partiti")) return [
      { icon: "🏦", label: T("Da dove arrivano questi soldi?", "¿De dónde sale este dinero?"), answer: T("In Italia dal 2 per mille: nella dichiarazione dei redditi scegli un partito e una piccola parte della tua IRPEF va a lui. In Spagna dallo Stato: un terzo secondo i seggi, due terzi secondo i voti.", "En España, del Estado: un tercio según los escaños y dos tercios según los votos. En Italia, del 2 por mil: en la declaración de la renta eliges un partido y una pequeña parte de tu IRPEF va para él.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/cuanto-cuesta-el-carnaval", "/quanto-costa-il-carnevale")) return [
      { icon: "🎭", label: T("Chi paga il Carnevale?", "¿Quién paga el Carnaval?"), answer: T("Dipende dal paese. Nei bilanci che abbiamo letto: Comune, Regione, biglietti, sponsor e una parte piccola dallo Stato.", "En Santa Cruz de Tenerife, sobre todo el ayuntamiento. Una parte vuelve con patrocinios, ayudas y puestos de venta.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/sueldos-politicos", "/stipendi-politici")) return [
      { icon: "🏛️", label: T("Chi decide questi stipendi?", "¿Quién decide estos sueldos?"), answer: T("Li fissa la legge, non il politico. E sono pubblicati: in Italia da Camera e Senato, in Spagna dal Portale della Trasparenza.", "Los fija la ley, no el político. Y se publican: en España en el Portal de Transparencia, en Italia por Cámara y Senado.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/sueldos-profesiones", "/stipendi-professioni")) return [
      { icon: "⚠️", label: T("Perché dite «stipendio tipico»?", "¿Por qué decís «sueldo típico»?"), answer: T("Perché non è una cifra fissa: cambia molto secondo regione, anzianità e ruolo. Diamo la media, non una promessa.", "Porque no es una cifra fija: cambia mucho según comunidad, antigüedad y puesto. Damos la media, no una promesa.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/fondos-europeos", "/fondi-europei-pnrr")) return [
      { icon: "🎁", label: T("Questi soldi vanno restituiti?", "¿Hay que devolver este dinero?"), answer: T("In parte no: le sovvenzioni «a fondo perduto» sono regalate. I prestiti invece sì, ma a condizioni vantaggiose.", "En parte no: las subvenciones «a fondo perdido» son regaladas. Los préstamos sí, pero en condiciones ventajosas.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/stipendi-motogp", "/sueldos-motogp")) return [
      { icon: "⚠️", label: T("Sono cifre ufficiali?", "¿Son cifras oficiales?"), answer: T("No: i team non pubblicano gli ingaggi. Quelle che vedi sono stime di stampa, e te lo scriviamo chiaro. Anche il salario minimo del 2027, per ora, lo racconta solo la stampa.", "No: los equipos no publican los contratos. Lo que ves son estimaciones de prensa, y te lo decimos claro. También el salario mínimo de 2027, por ahora, solo lo cuenta la prensa.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/jugadores", "/soldi-giocatori")) return [
      { icon: "💸", label: T("Differenza tra trasferimento e stipendio?", "¿Diferencia entre fichaje y sueldo?"), answer: T("Il trasferimento è quanto un club paga a un altro per il cartellino (è pubblico). Lo stipendio è quanto prende il giocatore, e quello NON è ufficiale: girano solo stime.", "El fichaje es lo que un club paga a otro por el traspaso (es público). El sueldo es lo que cobra el jugador, y eso NO es oficial: solo hay estimaciones.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/champions-league", "/premi-champions-league", "/eurocopa", "/premi-europei", "/mundial-2026", "/premi-mondiali-2026")) return [
      { icon: "🏆", label: T("Chi prende questi soldi?", "¿Quién cobra este dinero?"), answer: T("Le federazioni e i club, non i singoli giocatori. Poi ognuno decide quanto girare a squadra e staff.", "Las federaciones y los clubes, no los jugadores directamente. Luego cada uno decide cuánto da al equipo y al cuerpo técnico.") },
      { icon: "💡", label: T("Spiegami questa pagina", "Explícame esta página"), act: goExplainer },
    ];
    if (is("/ranking")) return [
      { icon: "📊", label: T("Cosa vuol dire?", "¿Qué significa esto?"), act: goExplainer },
      { icon: "❓", label: T("Chi spende di più «sperpera»?", "¿Quien más gasta «derrocha»?"), answer: T("No per forza: le città grandi spendono di più perché hanno più abitanti e più servizi da pagare.", "No por fuerza: las ciudades grandes gastan más porque tienen más habitantes y más servicios que pagar.") },
    ];
    if (is("/records", "/record-soldi-pubblici")) return [
      { icon: "💡", label: T("Cosa sono i record?", "¿Qué son los récords?"), act: goExplainer },
      { icon: "🏦", label: T("Cos'è il debito?", "¿Qué es la deuda?"), answer: debtA },
    ];
    if (is("/futbol", "/calcio")) return [
      { icon: "⚽", label: T("Cos'è il «tetto salariale»?", "¿Qué es el «límite salarial»?"), answer: T("È il tetto massimo che la LaLiga permette a un club di spendere per la rosa, in base a ricavi e debiti. Non è quanto spende davvero.", "Es el tope máximo que LaLiga permite gastar a un club en su plantilla, según sus ingresos y deudas. No es lo que gasta de verdad.") },
      { icon: "💶", label: T("Cosa sono i «ricavi»?", "¿Qué son los «ingresos»?"), answer: T("I soldi che il club incassa in un anno (biglietti, TV, sponsor). Non è quanto «vale» la squadra.", "El dinero que el club recauda en un año (entradas, TV, patrocinios). No es cuánto «vale» el equipo.") },
    ];
    if (is("/escandalos", "/scandali-soldi-pubblici")) return [
      { icon: "🕵️", label: T("Come funziona?", "¿Cómo funciona?"), answer: T("Raccolgo notizie vere di giornali sui soldi pubblici, ognuna con la sua fonte. Non accuso nessuno: fino a sentenza, ognuno è innocente.", "Reúno noticias reales de medios sobre el dinero público, cada una con su fuente. No acuso a nadie: hasta sentencia, todos inocentes.") },
      { icon: "🏠", label: T("Torna alla home", "Volver al inicio"), act: () => nav("/") },
    ];
    if (is("/bulos", "/bufale-soldi-pubblici")) return [
      { icon: "✅", label: T("Come funziona?", "¿Cómo funciona?"), answer: T("Prendo le bufale virali e ti mostro la cifra vera, con il link alla verifica fatta da fact-checker indipendenti.", "Cojo los bulos virales y te muestro la cifra real, con el enlace a la verificación de fact-checkers independientes.") },
      { icon: "🏠", label: T("Torna alla home", "Volver al inicio"), act: () => nav("/") },
    ];
    // home + fallback
    return [
      { icon: "🔎", label: T("Trova la tua città", "Encuentra tu ciudad"), act: goSearch },
      { icon: "❓", label: T("Cos'è questo sito?", "¿Qué es esta web?"), answer: T("Ti mostro, con dati ufficiali, quanto incassa, spende e deve ogni città di Spagna e Italia — e quanto guadagna il sindaco. Tutto spiegato facile.", "Te muestro, con datos oficiales, cuánto ingresa, gasta y debe cada ciudad de España e Italia — y cuánto cobra el alcalde. Todo explicado fácil.") },
      { icon: "🏆", label: T("Mostrami i record", "Enséñame los récords"), act: () => nav("/records/") },
      { icon: "⚽", label: T("Il calcio", "El fútbol"), act: () => nav("/futbol/") },
    ];
  };

  // Nel gioco no: coprirebbe il pulsante che si tocca a ogni duello.
  if (hidden || is("/juego-dinero-publico", "/gioco-soldi-pubblici")) return null;
  const inTour = tourStep >= 0;
  const steps = TOUR[lang];
  const list = items();

  // El globo va en absolute: así, al abrirse solo, no mueve la caja de Claro
  // (Lighthouse lo contaba como salto de página, CLS).
  return (
    <div className="fixed z-[60] right-3 bottom-3 sm:right-5 sm:bottom-5 flex flex-col items-end gap-2 pointer-events-none">
      {open && (
        <div className="mascot-bubble-in pointer-events-auto absolute bottom-full right-0 mb-2 w-[86vw] max-w-[20rem] glass px-4 py-3.5 rounded-2xl rounded-br-sm shadow-[0_18px_50px_-18px_rgba(0,0,0,0.75)]">
          <button onClick={() => (inTour ? endTour() : setOpen(false))} aria-label={it ? "Chiudi" : "Cerrar"} className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#0b1226] border border-[var(--panel-border)] text-muted hover:text-fg text-sm leading-none">×</button>

          {inTour ? (
            <>
              <p className="text-sm text-fg/90 leading-snug">{steps[tourStep]}</p>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-1" aria-hidden="true">
                  {steps.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === tourStep ? "w-4 bg-cyan" : "w-1.5 bg-white/20"}`} />)}
                </span>
                <button onClick={nextTour} className="text-xs font-semibold text-[#05070f] bg-gradient-to-r from-cyan to-violet rounded-full px-3 py-1.5 hover:brightness-110">
                  {tourStep + 1 < steps.length ? (it ? "Avanti →" : "Siguiente →") : (it ? "Iniziamo!" : "¡Vamos!")}
                </button>
              </div>
              <button onClick={endTour} className="mt-1 py-2 text-xs text-muted hover:text-fg underline">{it ? "salta il tour" : "saltar el tour"}</button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <Mascot size={26} />
                <p className="text-[13px] font-semibold text-fg">{intro()}</p>
              </div>
              <ul className="mt-1 -mx-1">
                {list.map((item, i) => (
                  <li key={item.label}>
                    <button className="claro-item text-fg/90" onClick={() => (item.act ? item.act() : setAns(ans === i ? -1 : i))}>
                      <span className="shrink-0">{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                      <span className="text-cyan shrink-0 text-xs">{item.act ? "→" : ans === i ? "−" : "+"}</span>
                    </button>
                    {!item.act && ans === i && <p className="text-[13px] text-muted leading-relaxed px-3 pb-2">{item.answer}</p>}
                  </li>
                ))}
              </ul>
              <button onClick={turnOff} className="mt-1 py-2 text-xs text-muted hover:text-fg underline">{it ? "non mostrarmi più" : "no mostrar más"}</button>
            </>
          )}
        </div>
      )}

      {peek && (
        <button
          onClick={toggle}
          className="mascot-bubble-in pointer-events-auto absolute bottom-full right-0 mb-1 max-w-[11rem] glass px-3 py-2 rounded-2xl rounded-br-sm text-xs text-fg/90 text-left leading-snug shadow-[0_12px_30px_-12px_rgba(0,0,0,0.75)]"
        >
          {T("Ciao! Se un numero non ti è chiaro, toccami.", "¡Hola! Si un número no se entiende, tócame.")}
        </button>
      )}

      {/* En el móvil Claro es más pequeño (no tapa el contenido) y lleva un «?». */}
      <button onClick={toggle} aria-label={it ? "Claro, il tuo aiutante" : "Claro, tu ayudante"} aria-expanded={open} className="pointer-events-auto mascot-bob relative rounded-full drop-shadow-[0_8px_24px_rgba(34,211,238,0.35)]">
        <span className={`inline-block origin-bottom-right scale-[0.7] sm:scale-100 -mt-[22px] -ml-[22px] sm:m-0 ${hop ? "mascot-hop" : ""}`}>
          <Mascot size={72} wave={open && !inTour && pathname === "/"} />
        </span>
        {!open && (
          <span aria-hidden="true" className="sm:hidden absolute top-0 left-0 w-5 h-5 rounded-full bg-cyan text-[#05070f] text-xs font-bold leading-5 text-center shadow">?</span>
        )}
      </button>
    </div>
  );
}
