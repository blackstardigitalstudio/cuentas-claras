// Regole del «Duello delle monete»: quali città si sfidano, e come si contano i giorni.
// Tutto deterministico: stesso giorno + stesso paese = stessi 5 duelli per tutti,
// così due amici possono confrontare il risultato. Nessun server.

export type Paese = "es" | "it";
export type Misura = "gasto" | "deuda" | "sueldo" | "inversion";
/** s = slug, n = nome, p = abitanti; le misure ci sono solo se confrontabili (vedi scripts/gioco-dati.ts). */
export type CittaGioco = { s: string; n: string; p: number } & Partial<Record<Misura, number>>;
export type Duello = { m: Misura; a: CittaGioco; b: CittaGioco };

export const DUELLI = 5;
export const PERCORSO: Record<Paese, string> = { es: "/juego-dinero-publico/", it: "/gioco-soldi-pubblici/" };

// Il duello n.1 è del 28/12/2026. Non cambiarla: sposterebbe i numeri già condivisi.
const PRIMO_GIORNO = Date.UTC(2026, 11, 28) / 864e5;

/** Numero del duello di oggi, secondo il calendario di chi gioca. */
export function numeroDiOggi(ora: Date): number {
  return Math.max(1, Date.UTC(ora.getFullYear(), ora.getMonth(), ora.getDate()) / 864e5 - PRIMO_GIORNO + 1);
}

// mulberry32: generatore piccolo e ripetibile.
function caso(seme: number) {
  let a = seme >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MISURE: Record<Paese, Misura[]> = {
  es: ["gasto", "deuda", "sueldo", "gasto", "deuda"],
  it: ["gasto", "inversion", "sueldo", "gasto", "inversion"],
};

// Quanto una cifra supera l'altra: si parte facile e si arriva al filo.
// Mai sotto il 12%: la differenza si deve vedere a occhio nelle pile.
const SCARTI: [number, number][] = [
  [2.2, 12],
  [1.7, 4],
  [1.4, 2.4],
  [1.2, 1.7],
  [1.12, 1.4],
];

/** I 5 duelli di un seme. `citta` è l'elenco del paese, dalla più grande alla più piccola. */
export function duelli(paese: Paese, citta: CittaGioco[], seme: number): Duello[] {
  const r = caso(seme * 7919 + (paese === "it" ? 104729 : 0));
  const misure = [...MISURE[paese]];
  for (let i = misure.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [misure[i], misure[j]] = [misure[j], misure[i]];
  }
  // Due volte vince la città più piccola, due volte la più grande, una volta a caso:
  // chi tocca sempre la stessa non può indovinarle tutte.
  const piccolaVince = [true, true, false, false, r() < 0.5];
  for (let i = piccolaVince.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [piccolaVince[i], piccolaVince[j]] = [piccolaVince[j], piccolaVince[i]];
  }
  const usate = new Set<string>();
  return misure.map((m, i) => {
    const buone = citta.filter((c) => c[m] != null && !usate.has(c.s));
    const note = buone.slice(0, 25); // almeno una delle due la conoscono tutti
    const [min, max] = SCARTI[i];
    let scelta: [CittaGioco, CittaGioco] | null = null;
    for (let k = 0; k < 900 && !scelta; k++) {
      const x = note[Math.floor(r() * note.length)];
      const y = buone[Math.floor(r() * buone.length)];
      const [alto, basso] = x[m]! >= y[m]! ? [x, y] : [y, x];
      if (alto === basso || alto[m] === basso[m]) continue;
      const q = basso[m]! > 0 ? alto[m]! / basso[m]! : Infinity;
      if (q < 1.12 || alto[m]! < 60) continue; // sotto i 60 € la pila sarebbe di poche monete
      // Se il filtro completo non trova nulla, si allenta: prima la fascia, poi chi vince.
      if (k < 600 && (q < min || (q > max && !(i === 0 && q === Infinity)))) continue;
      if (k < 750 && alto.p < basso.p !== piccolaVince[i]) continue;
      scelta = r() < 0.5 ? [alto, basso] : [basso, alto];
    }
    if (!scelta) throw new Error(`gioco: nessun duello per ${paese}/${m}`);
    usate.add(scelta[0].s).add(scelta[1].s);
    return { m, a: scelta[0], b: scelta[1] };
  });
}

/** Quanto vale una moneta (1, 2 o 5 × 10ⁿ): la pila più alta ha sempre fra 48 e 120 monete. */
export function valoreMoneta(massimo: number): number {
  let passo = 1;
  for (let e = 1; ; e *= 10) {
    for (const k of [1, 2, 5]) {
      passo = k * e;
      if (massimo / passo <= 120) return passo;
    }
  }
}

/** 0 = vince a, 1 = vince b. */
export const vincitore = (d: Duello): 0 | 1 => (d.a[d.m]! > d.b[d.m]! ? 0 : 1);

// ─── Quello che il telefono si ricorda (niente account, niente cookie) ─────────
export type Memoria = { giorno: number; risposte: boolean[]; serie: number; record: number };
const VUOTA: Memoria = { giorno: 0, risposte: [], serie: 0, record: 0 };
const chiave = (p: Paese) => `cc-duello-${p}`;

export function leggi(p: Paese): Memoria {
  try {
    const m = JSON.parse(window.localStorage.getItem(chiave(p)) || "null");
    if (m && Number.isInteger(m.giorno) && Array.isArray(m.risposte))
      return {
        giorno: m.giorno,
        risposte: m.risposte.slice(0, DUELLI).map(Boolean),
        serie: Number(m.serie) || 0,
        record: Number(m.record) || 0,
      };
  } catch {}
  return VUOTA;
}

/** Salva le risposte di oggi. La serie sale di 1 quando si finiscono i 5 duelli. */
export function salva(p: Paese, giorno: number, risposte: boolean[]): Memoria {
  const v = leggi(p);
  const giaFinito = v.giorno === giorno && v.risposte.length >= DUELLI;
  if (giaFinito || giorno < v.giorno) return v; // data tornata indietro (viaggio): la serie resta
  // Se ieri non si è finito, la serie riparte da zero.
  const ieriFinito = v.giorno === giorno || (v.giorno === giorno - 1 && v.risposte.length >= DUELLI);
  let serie = ieriFinito ? v.serie : 0;
  if (risposte.length >= DUELLI) serie += 1;
  const m = { giorno, risposte, serie, record: Math.max(v.record, serie) };
  try {
    window.localStorage.setItem(chiave(p), JSON.stringify(m));
  } catch {}
  return m;
}
