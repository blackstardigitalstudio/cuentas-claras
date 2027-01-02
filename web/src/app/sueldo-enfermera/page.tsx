import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /stipendio-infermiere/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function SueldoEnfermeraPage() {
  return <VistaDomanda d={ES} />;
}
