import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /pensione-parlamentari-vitalizi/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function CuantoCobraUnExpresidentePage() {
  return <VistaDomanda d={ES} />;
}
