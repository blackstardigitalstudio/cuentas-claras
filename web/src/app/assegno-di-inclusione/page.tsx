import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../ingreso-minimo-vital/dati";

// Versione italiana (gemella: /ingreso-minimo-vital/). Testi, cifre e fonti in ../ingreso-minimo-vital/dati.ts.
export const metadata = metaDomanda(IT);

export default function AssegnoDiInclusionePage() {
  return <VistaDomanda d={IT} />;
}
