"use client";

import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import DuelloMonete from "@/components/DuelloMonete";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import { FONTI } from "@/lib/jsonld";
import { FAQ } from "./testi";

export default function JuegoClient({ locale = "es" }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const fonti = it
    ? [FONTI.siope, FONTI.dmInterno]
    : [{ name: "Ministerio de Hacienda, vía Gobierto · Presupuestos 2025", url: "https://presupuestos.gobierto.es" }, FONTI.haciendaDeuda, FONTI.ispa];
  const altre = it
    ? [["/stipendi-sindaci/", "Quanto prende il tuo sindaco"], ["/spesa-comuni/", "I comuni che spendono di più"], ["/confronta/", "Confronta due città"], ["/", "Cerca la tua città"]]
    : [["/sueldos-alcaldes/", "Cuánto cobra tu alcalde"], ["/deuda-municipios/", "Los ayuntamientos que más deben"], ["/comparar/", "Compara dos ciudades"], ["/", "Busca tu ciudad"]];

  return (
    <>
      <SiteNav />
      <div className="mx-auto max-w-4xl">
      <header className="pt-5 sm:pt-8">
        <h1 className="text-[26px] sm:text-4xl font-bold tracking-tight">{t("El duelo de las monedas", "Il duello delle monete")}</h1>
        <p className="mt-1 text-sm sm:text-base text-muted text-pretty">
          {t("Dos ciudades y dinero público de verdad. ¿Cuál gana?", "Due città e soldi pubblici veri. Quale vince?")}
        </p>
      </header>

      <div className="mt-4 sm:mt-6">
        <DuelloMonete />
      </div>

      <section className="mt-12 max-w-2xl">
        <h2 className="text-xl sm:text-2xl font-bold">{t("Por qué monedas", "Perché le monete")}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-fg/85">
          {t(
            "«1.456 € por vecino» se lee y se olvida. Un montón de monedas, no. En cada duelo las dos pilas usan la misma moneda, así que lo que ves es la proporción de verdad: si una pila es el doble, la cifra es el doble.",
            "«1.456 € per abitante» lo leggi e lo dimentichi. Un mucchio di monete no. In ogni duello le due pile usano la stessa moneta, quindi quello che vedi è la proporzione vera: se una pila è il doppio, la cifra è il doppio.",
          )}
        </p>
        <h2 className="mt-8 text-xl sm:text-2xl font-bold">{t("De dónde salen las cifras", "Da dove vengono le cifre")}</h2>
        <ul className="mt-2 space-y-1.5 text-[15px]">
          {fonti.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-fg/85 underline underline-offset-4 decoration-[var(--panel-border)] hover:decoration-cyan">{f.name}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-2xl">
        <h2 className="text-xl sm:text-2xl font-bold">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="mt-2 divide-y divide-[var(--panel-border)]">
          {FAQ[locale].map((f) => (
            <details key={f.q}>
              <summary className="min-h-[48px] py-3 cursor-pointer font-medium marker:text-cyan">{f.q}</summary>
              <p className="pb-4 text-[15px] leading-relaxed text-fg/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10" aria-label={t("Más páginas", "Altre pagine")}>
        <h2 className="text-xl sm:text-2xl font-bold">{t("Y ahora, la tuya", "E adesso, la tua")}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {altre.map(([href, nome]) => (
            <li key={href}>
              <Link href={href} className="duello-altro inline-flex min-h-[44px] items-center rounded-full px-4 text-sm">{nome}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="mt-12 border-t border-[var(--panel-border)] pt-5 text-sm text-muted">
        <p>
          Made in Italy 🇮🇹 · Created by{" "}
          <a href="https://www.blackstardigitalstudio.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Blackstar Digital Studio</a>
        </p>
      </footer>
      </div>
    </>
  );
}
