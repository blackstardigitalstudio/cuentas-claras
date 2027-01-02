import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../cuanto-cobra-un-presidente-autonomico/dati";

// Versione italiana (gemella: /cuanto-cobra-un-presidente-autonomico/). Testi, cifre e fonti in ../cuanto-cobra-un-presidente-autonomico/dati.ts.
export const metadata = metaDomanda(IT);

export default function QuantoGuadagnaUnPresidenteDiRegionePage() {
  return <VistaDomanda d={IT} />;
}
