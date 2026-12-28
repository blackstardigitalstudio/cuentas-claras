// Testi del «Duello delle monete». Spagnolo sempre per primo.
import type { Duello, Misura, Paese } from "@/lib/gioco";

export const DOMANDA: Record<Paese, Record<Misura, string>> = {
  es: {
    gasto: "¿Qué ayuntamiento gasta más por cada vecino?",
    deuda: "¿Qué ayuntamiento debe más por cada vecino?",
    sueldo: "¿Qué ciudad le paga más a su alcalde?",
    inversion: "¿Qué ayuntamiento invierte más por cada vecino?",
  },
  it: {
    gasto: "Quale comune spende di più per ogni abitante?",
    deuda: "Quale comune deve di più per ogni abitante?",
    sueldo: "Quale città paga di più il suo sindaco?",
    inversion: "Quale comune investe di più per ogni abitante?",
  },
};

/** Una riga sotto la domanda: di cosa è la cifra, in parole povere. */
export const SPIEGA: Record<Paese, Record<Misura, string>> = {
  es: {
    gasto: "Todo su presupuesto de 2025, repartido entre sus vecinos.",
    deuda: "Lo que aún tenía que devolver a 31/12/2025.",
    sueldo: "Lo que cobró en 2024, en bruto. Solo alcaldes a tiempo completo todo el año.",
    inversion: "Obras y compras que duran años.",
  },
  it: {
    gasto: "Tutto quello che ha pagato nel 2025, diviso per i suoi abitanti.",
    deuda: "Quello che deve ancora restituire.",
    sueldo: "Lordi all'anno. La cifra la fissa la legge, non il comune.",
    inversion: "Strade, scuole, lavori: quello che ha pagato nel 2025.",
  },
};

export const UNITA: Record<Paese, Record<Misura, string>> = {
  es: { gasto: "por vecino", deuda: "por vecino", sueldo: "al año", inversion: "por vecino" },
  it: { gasto: "per abitante", deuda: "per abitante", sueldo: "all'anno", inversion: "per abitante" },
};

/** Numeri uguali su server e browser, con il punto delle migliaia anche a 4 cifre (1.868). */
export const cifra = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** «Ad Ancona», «A Bari». */
const ad = (nome: string) => `${nome[0] === "A" ? "Ad" : "A"} ${nome}`;

/** La frase dopo le monete: quanto è grande la differenza, detta a voce. */
export function racconto(p: Paese, d: Duello): string {
  const [alto, basso] = d.a[d.m]! > d.b[d.m]! ? [d.a, d.b] : [d.b, d.a];
  const x = alto[d.m]!;
  const y = basso[d.m]!;
  const it = p === "it";
  const piccola = alto.p < basso.p ? (it ? " Ed è la più piccola delle due." : " Y es la más pequeña de las dos.") : "";
  if (y === 0) return (it ? `${basso.n} non aveva debito.` : `${basso.n} no tenía deuda a 31/12/2025.`) + piccola;
  const q = x / y;
  if (q >= 1.95 && q <= 2.05) return (it ? `${ad(alto.n)} è circa il doppio che ${basso.n[0] === "A" ? "ad" : "a"} ${basso.n}.` : `En ${alto.n} es más o menos el doble que en ${basso.n}.`) + piccola;
  if (q > 2.05) {
    const volte = q >= 10 ? String(Math.round(q)) : (Math.round(q * 10) / 10).toString().replace(".", ",");
    return (it ? `${ad(alto.n)} è ${volte} volte la cifra di ${basso.n}.` : `En ${alto.n} es ${volte} veces lo de ${basso.n}.`) + piccola;
  }
  const pct = Math.round((q - 1) * 100);
  return (it ? `${ad(alto.n)} la cifra è più alta: +${pct}% rispetto ${basso.n[0] === "A" ? "ad" : "a"} ${basso.n}.` : `En ${alto.n} es un ${pct} % más que en ${basso.n}.`) + piccola;
}

export const VOTO: Record<Paese, string[]> = {
  es: [
    "Hoy te han engañado todas. Mañana hay revancha.",
    "Las cuentas engañan. Mañana hay revancha.",
    "Las cuentas engañan. Mañana hay revancha.",
    "Más de la mitad. No está nada mal.",
    "Casi pleno. Se te ha escapado una.",
    "Pleno. Te sabes las cuentas de memoria.",
  ],
  it: [
    "Oggi ti hanno fregato tutte. Domani c'è la rivincita.",
    "I conti ingannano. Domani c'è la rivincita.",
    "I conti ingannano. Domani c'è la rivincita.",
    "Più della metà. Niente male.",
    "Quasi en plein. Te n'è scappata una.",
    "En plein. I conti li sai a memoria.",
  ],
};

export const FAQ: Record<Paese, { q: string; a: string }[]> = {
  es: [
    { q: "¿Las cifras del juego son reales?", a: "Sí. Son las mismas de las fichas de cada ciudad. El gasto es el presupuesto de 2025 de cada ayuntamiento (Ministerio de Hacienda, vía Gobierto). La deuda es la que publica Hacienda a 31/12/2025. El sueldo es lo que cobró el alcalde en 2024, según el registro ISPA del Ministerio. Quedan fuera las ciudades que cambiaron de alcalde en 2024. Los vecinos son los del padrón." },
    { q: "¿Por qué se compara por vecino?", a: "Porque Madrid siempre gasta más que Soria: es mucho más grande. Al dividir entre los vecinos, las dos juegan con las mismas reglas." },
    { q: "¿Falta mi ciudad?", a: "Aquí solo salen ciudades de más de 50.000 habitantes con cifras del mismo año y de la misma fuente. Si no, el duelo no sería justo. Puedes buscar la tuya en la portada: hay más de 400 municipios de España." },
    { q: "¿Cuándo cambian los duelos?", a: "Cada día a medianoche. Son cinco y son los mismos para todos, así puedes comparar tu resultado con el de un amigo." },
    { q: "¿Tengo que registrarme?", a: "No. Es gratis y no pide nada. Tu racha se guarda solo en tu móvil." },
  ],
  it: [
    { q: "Le cifre del gioco sono vere?", a: "Sì. Sono le stesse delle schede di ogni città. Spesa e investimenti sono i pagamenti del 2025 registrati da SIOPE, la banca dati della Ragioneria Generale dello Stato. Lo stipendio del sindaco è quello pieno fissato per legge (decreto del 30 maggio 2022). Se il sindaco è un dipendente e continua a lavorare, prende la metà." },
    { q: "Perché si confronta per abitante?", a: "Perché Roma spende sempre più di Siena: è molto più grande. Se dividi per gli abitanti, le due città giocano con le stesse regole." },
    { q: "Manca la mia città?", a: "Qui ci sono solo città sopra i 40.000 abitanti. E ogni duello usa cifre dello stesso anno e della stessa fonte, se no non sarebbe giusto. Per questo Milano, Napoli o Torino escono solo nei duelli sullo stipendio del sindaco: dei loro conti abbiamo un altro anno o un'altra fonte. Li trovi comunque cercandole nella home." },
    { q: "Quando cambiano i duelli?", a: "Ogni giorno a mezzanotte. Sono cinque e sono uguali per tutti, così puoi confrontare il risultato con un amico." },
    { q: "Devo registrarmi?", a: "No. È gratis e non chiede niente. La tua serie resta solo sul tuo telefono." },
  ],
};
