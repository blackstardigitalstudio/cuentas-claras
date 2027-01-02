import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../cuanto-cuesta-un-preso/dati";

// Versione italiana (gemella: /cuanto-cuesta-un-preso/). Testi, cifre e fonti in ../cuanto-cuesta-un-preso/dati.ts.
export const metadata = metaDomanda(IT);

export default function QuantoCostaUnDetenutoPage() {
  return <VistaDomanda d={IT} />;
}
