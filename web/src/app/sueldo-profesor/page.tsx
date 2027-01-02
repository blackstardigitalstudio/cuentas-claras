import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /stipendio-insegnante/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function SueldoProfesorPage() {
  return <VistaDomanda d={ES} />;
}
