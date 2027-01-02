import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../sueldo-profesor/dati";

// Versione italiana (gemella: /sueldo-profesor/). Testi, cifre e fonti in ../sueldo-profesor/dati.ts.
export const metadata = metaDomanda(IT);

export default function StipendioInsegnantePage() {
  return <VistaDomanda d={IT} />;
}
