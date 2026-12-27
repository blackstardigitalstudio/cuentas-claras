"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

const SUFIJO = " · Cuentas Claras"; // el de `title.template` en layout.tsx

/**
 * Para las páginas con UNA sola URL en dos idiomas: el HTML estático (lo que lee
 * Google) sale con el título español; aquí el título de la pestaña sigue el
 * idioma del texto. Va dentro de <LocaleProvider>. `es` = el título de `metadata`.
 *
 * Next reescribe el <title> después del primer render, por eso se queda a la
 * escucha; solo toca el título de ESTA página, nunca el de aquella a la que se navega.
 */
export default function TituloPestana({ es, it }: { es: string; it: string }) {
  const { locale } = useLocale();
  useEffect(() => {
    const mio = locale === "it" ? it : es;
    const otro = locale === "it" ? es : it;
    const sync = () => {
      if (document.title === otro) document.title = mio;
      else if (document.title === otro + SUFIJO) document.title = mio + SUFIJO;
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => obs.disconnect();
  }, [locale, es, it]);
  return null;
}
