import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../cuanto-cobra-una-mesa-electoral/dati";

// Versione italiana (gemella: /cuanto-cobra-una-mesa-electoral/). Testi, cifre e fonti in ../cuanto-cobra-una-mesa-electoral/dati.ts.
export const metadata = metaDomanda(IT);

export default function QuantoPrendeUnoScrutatorePage() {
  return <VistaDomanda d={IT} />;
}
