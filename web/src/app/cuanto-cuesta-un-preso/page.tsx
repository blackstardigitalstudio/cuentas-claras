import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /quanto-costa-un-detenuto/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function CuantoCuestaUnPresoPage() {
  return <VistaDomanda d={ES} />;
}
