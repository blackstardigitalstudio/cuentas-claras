"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { DEFAULT_LOCALE, MESSAGES, type Locale, type Messages } from "./messages";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; m: Messages };

const LocaleContext = createContext<Ctx | null>(null);

// Preferencia del navegador: lo guardado en 'cc-locale' o, si no hay, el idioma
// del navegador. Se lee con useSyncExternalStore: en el servidor (y durante la
// hidratación) vale null → ES, igual que el HTML pre-renderizado (sin hydration
// mismatch); justo después React vuelve a pintar con el valor real.
function readPreferred(): Locale | null {
  try {
    const saved = window.localStorage.getItem("cc-locale");
    if (saved === "es" || saved === "it") return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith("it") ? "it" : null;
}
function subscribePreferred(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

export function LocaleProvider({ children, force }: { children: React.ReactNode; force?: Locale }) {
  // Con `force`, la página tiene idioma FIJO: se pre-renderiza en ese idioma y no
  // autodetecta. Es lo que permite tener URLs italianas que Google vea en italiano.
  const preferred = useSyncExternalStore(subscribePreferred, readPreferred, () => null);
  // Lo que el usuario elige con el botón ES/IT en esta página.
  const [chosen, setChosen] = useState<Locale | null>(null);
  const locale: Locale = chosen ?? force ?? preferred ?? DEFAULT_LOCALE;

  // Mantén <html lang> sincronizado con el idioma activo (autodetección o toggle),
  // por accesibilidad y SEO.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (l: Locale) => {
    setChosen(l);
    try {
      window.localStorage.setItem("cc-locale", l);
    } catch {}
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, m: MESSAGES[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale debe usarse dentro de <LocaleProvider>");
  return ctx;
}

/** Acceso directo a los mensajes del idioma actual. */
export function useMessages(): Messages {
  return useLocale().m;
}
