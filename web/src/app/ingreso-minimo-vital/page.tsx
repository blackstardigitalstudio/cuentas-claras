import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /assegno-di-inclusione/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function IngresoMinimoVitalPage() {
  return <VistaDomanda d={ES} />;
}
