import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../cuanto-cobra-un-expresidente/dati";

// Versione italiana (gemella: /cuanto-cobra-un-expresidente/). Testi, cifre e fonti in ../cuanto-cobra-un-expresidente/dati.ts.
export const metadata = metaDomanda(IT);

export default function PensioneParlamentariVitaliziPage() {
  return <VistaDomanda d={IT} />;
}
