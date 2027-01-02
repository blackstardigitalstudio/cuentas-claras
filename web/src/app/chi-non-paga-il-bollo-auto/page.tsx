import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../quien-no-paga-impuesto-circulacion/dati";

// Versione italiana (gemella: /quien-no-paga-impuesto-circulacion/). Testi, cifre e fonti in ../quien-no-paga-impuesto-circulacion/dati.ts.
export const metadata = metaDomanda(IT);

export default function ChiNonPagaIlBolloAutoPage() {
  return <VistaDomanda d={IT} />;
}
