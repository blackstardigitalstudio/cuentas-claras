"use client";

import { useState } from "react";
import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import Aggiornato from "@/components/Aggiornato";
import {
  FUENTES, DATA_ES, DATA_IT,
  ES_GEN, ES_MIN, ES_CONY, ES_PNC, ES_IPC_NOV, ES_PAGAS, ES_MIN_SOLO, ES_MIN_CONY, ES_MIN_SOLO_MES, ES_MIN_CONY_MES,
  ES_2026, ES_PNC_2026, ES_PNC_2027, ES_MAX_2027, ES_MIN_MENOR65, ES_VIUDEDAD_2027, alMes, ES_BRECHA_2027, ES_MEDIA_JUB, ES_MEDIA_JUB_2027, ES_EXTRA_JUB, ES_EXTRA_SIST, ES_PERSONAS, ES_PENSIONES,
  ES_CLASES_PASIVAS, ES_TOT_PENSIONES, ES_PERS_MIN, ES_PERS_PNC, ES_PERS_IMV, ES_ESEMPI,
  IT_PEREQ, IT_PEREQ_2026, IT_TM_2026, IT_TM_2027, IT_TM_DIFF, IT_4X_OGGI, IT_MENS, IT_EXTRA_MIN_2026, IT_ESEMPI,
  eur, pct, sube, numEs, numIt, type Faq,
} from "./dati";

// Subida de las pensiones 2027: España (+3,5%) e Italia (+3,2%). Fuentes y cálculos en ./dati.ts.
// La página española pone España primero; la italiana, Italia (clase country-flip).

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

function Calcolatrice({ it }: { it: boolean }) {
  const t = (es: string, itx: string) => (it ? itx : es);
  const [valore, setValore] = useState("");
  const n = Number(valore.replace(/\./g, "").replace(",", "."));
  const ok = valore.trim() !== "" && Number.isFinite(n) && n > 0 && n < 20000;
  const e = (x: number) => eur(Math.round(x * 100) / 100, it);
  return (
    <div className="glass p-4 sm:p-5">
      <label htmlFor="pension-hoy" className="text-sm font-semibold block">
        {t("¿Cuánto cobras hoy al mes (bruto)?", "Quanto prendi oggi al mese (lordo)?")}
      </label>
      <input
        id="pension-hoy"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t("Ej.: 1.200", "Es.: 1.200")}
        value={valore}
        onChange={(ev) => setValore(ev.target.value)}
        className="mt-2 w-full min-h-[44px] rounded-xl bg-white/5 border border-[var(--panel-border)] px-4 text-base focus:outline-none focus:border-cyan"
      />
      {ok && (
        <div className="country-flip grid gap-3 mt-4 sm:grid-cols-2">
          <div className="country-es rounded-xl bg-white/5 p-3">
            <p className="text-xs text-muted">🇪🇸 {t("Pensión contributiva en España", "Pensione contributiva in Spagna")} (+{pct(ES_GEN, it)})</p>
            <p className="tabular text-xl font-semibold text-emerald-300 mt-1">{e(n + sube(n, ES_GEN))}</p>
            <p className="text-xs text-muted">{t(`${e(sube(n, ES_GEN))} más al mes, ${e(sube(n, ES_GEN) * ES_PAGAS)} al año en 14 pagas`, `${e(sube(n, ES_GEN))} in più al mese, ${e(sube(n, ES_GEN) * ES_PAGAS)} l'anno in 14 mensilità`)}</p>
          </div>
          <div className="country-it rounded-xl bg-white/5 p-3">
            <p className="text-xs text-muted">🇮🇹 {t("Pensión en Italia", "Pensione in Italia")} (+{pct(IT_PEREQ, it)})</p>
            {n <= IT_ESEMPI[IT_ESEMPI.length - 1] ? (
              <>
                <p className="tabular text-xl font-semibold text-emerald-300 mt-1">{e(n + sube(n, IT_PEREQ))}</p>
                <p className="text-xs text-muted">{t(`${e(sube(n, IT_PEREQ))} más al mes, ${e(sube(n, IT_PEREQ) * IT_MENS)} al año en 13 pagas`, `${e(sube(n, IT_PEREQ))} in più al mese, ${e(sube(n, IT_PEREQ) * IT_MENS)} l'anno in 13 mensilità`)}</p>
              </>
            ) : (
              <p className="text-sm text-muted mt-1">{t(
                `Con las reglas de hoy, al menos ${e(sube(n, IT_PEREQ * 0.75))} más al mes. Los Presupuestos de 2027, ahora en el Senado italiano, pueden bajar esta cifra para las pensiones altas. Por encima de unas 4 veces la mínima, una parte sube menos: la cifra exacta depende del umbral oficial del INPS.`,
                `Con le regole in vigore oggi, almeno ${e(sube(n, IT_PEREQ * 0.75))} in più al mese. La Manovra 2027, ora al Senato, può abbassare questa cifra per le pensioni alte. Sopra circa 4 volte il minimo una parte sale di meno: la cifra esatta dipende dalla soglia ufficiale INPS.`,
              )}</p>
            )}
          </div>
        </div>
      )}
      <p className="text-xs text-muted mt-3">{t(
        "Cálculo nuestro con los porcentajes oficiales. Si cobras complemento a mínimos en España, te toca la subida de las mínimas (más abajo).",
        "Calcolo nostro con le percentuali ufficiali. In Spagna, chi ha l'integrazione al minimo riceve l'aumento delle minime (più sotto).",
      )}</p>
    </div>
  );
}

function Inner({ faq, risposta }: { faq: Faq[]; risposta: string }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const e = (n: number) => eur(n, it);
  const p = (n: number) => pct(n, it);
  const num = (n: number, dec = 0) => (it ? numIt : numEs)(n, dec);

  // Tabla España por tipo: importes del BOE (Real Decreto-ley 46/2026), al año, repartidos en 14 pagas.
  const tablaEs: { k: string; a26: string; a27: string; s: string }[] = [
    { k: t("Pensión contributiva (jubilación, incapacidad, viudedad…)", "Pensione contributiva (vecchiaia, invalidità, reversibilità…)"), a26: t("la tuya", "la tua"), a27: t(`la tuya + ${p(ES_GEN)}`, `la tua + ${p(ES_GEN)}`), s: `+${p(ES_GEN)}` },
    { k: t("Mínima de jubilación, 65 años o más, sin cónyuge", "Minima di vecchiaia, 65 anni o più, senza coniuge"), a26: `${e(ES_MIN_SOLO_MES[2026])}`, a27: `${e(ES_MIN_SOLO_MES[2027])}`, s: `≈ +${p(ES_MIN)}` },
    { k: t("Mínima de jubilación, 65 años o más, con cónyuge a cargo", "Minima di vecchiaia, 65 anni o più, con coniuge a carico"), a26: `${e(ES_MIN_CONY_MES[2026])}`, a27: `${e(ES_MIN_CONY_MES[2027])}`, s: `+${p(ES_CONY)}` },
    { k: t("Mínima de jubilación, menos de 65 años, sin cónyuge", "Minima di vecchiaia, meno di 65 anni, senza coniuge"), a26: e(alMes(ES_2026.menor65)), a27: e(alMes(ES_MIN_MENOR65.solo)), s: `≈ +${p(ES_MIN)}` },
    { k: t("Mínima de viudedad con cargas familiares", "Minima di reversibilità con familiari a carico"), a26: e(alMes(ES_2026.viuCargas)), a27: e(alMes(ES_VIUDEDAD_2027.cargas)), s: `+${p(ES_CONY)}` },
    { k: t("Mínima de viudedad, 65 años o más (o discapacidad del 65%)", "Minima di reversibilità, 65 anni o più (o invalidità del 65%)"), a26: e(alMes(ES_2026.viu65)), a27: e(alMes(ES_VIUDEDAD_2027.m65)), s: `≈ +${p(ES_MIN)}` },
    { k: t("Mínima de viudedad, de 60 a 64 años", "Minima di reversibilità, da 60 a 64 anni"), a26: e(alMes(ES_2026.viu60)), a27: e(alMes(ES_VIUDEDAD_2027.m60)), s: `≈ +${p(ES_MIN)}` },
    { k: t("Mínima de viudedad, menos de 60 años", "Minima di reversibilità, meno di 60 anni"), a26: e(alMes(ES_2026.viuMenor60)), a27: e(alMes(ES_VIUDEDAD_2027.menor60)), s: `≈ +${p(ES_MIN)}` },
    { k: t("Pensión no contributiva", "Pensione non contributiva"), a26: e(ES_PNC_2026), a27: e(alMes(ES_PNC_2027)), s: `+${p(ES_PNC)}` },
    { k: t("Ingreso Mínimo Vital", "Ingreso Mínimo Vital (reddito minimo)"), a26: "—", a27: t("según tu hogar", "secondo la famiglia"), s: `+${p(ES_PNC)}` },
    { k: t("Complemento brecha de género (por hijo)", "Integrazione per i figli (divario di genere)"), a26: e(ES_2026.brechaMes), a27: e(ES_BRECHA_2027), s: `+${p(ES_GEN)}` },
    { k: t("Pensión máxima, si empieza ese año", "Pensione massima, se inizia in quell'anno"), a26: e(ES_2026.maxMes), a27: e(ES_MAX_2027.mes), s: "+3,6%" },
  ];

  const spagna = (
    <section className="country-es mt-10" id="espana">
      <h2 className="text-lg md:text-xl font-semibold">🇪🇸 {t("Subida de las pensiones 2027 en España: la tabla", "Aumento pensioni 2027 in Spagna: la tabella")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        `Euros brutos al mes, en ${ES_PAGAS} pagas. Importes del BOE, Real Decreto-ley 46/2026.`,
        `Euro lordi al mese, per ${ES_PAGAS} mensilità. Importi del BOE, decreto 46/2026.`,
      )}</p>
      <div className="glass p-3 sm:p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted text-left">
              <th className="font-normal pb-2 pr-2">{t("Tipo de pensión", "Tipo di pensione")}</th>
              <th className="font-normal pb-2 px-2 text-right">2026</th>
              <th className="font-normal pb-2 px-2 text-right">2027</th>
              <th className="font-normal pb-2 pl-2 text-right hidden sm:table-cell">{t("Subida", "Aumento")}</th>
            </tr>
          </thead>
          <tbody>
            {tablaEs.map((r) => (
              <tr key={r.k} className="border-t border-white/5">
                <td className="py-2 pr-2">{r.k}</td>
                <td className="py-2 px-2 text-right tabular whitespace-nowrap text-muted">{r.a26}</td>
                <td className={`py-2 px-2 text-right tabular font-semibold text-emerald-300 ${/^[\d.,]+ €$/.test(r.a27) ? "whitespace-nowrap" : "text-xs"}`}>
                  {r.a27}
                  {/* En el móvil la cuarta columna no cabe: el % va debajo del importe. */}
                  <span className="block text-xs text-fg sm:hidden">{r.s}</span>
                </td>
                <td className="py-2 pl-2 text-right tabular whitespace-nowrap font-semibold hidden sm:table-cell">{r.s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted mt-3">
        {t(
          `El BOE da las mínimas en euros al año. Las de jubilación con 65 años o más: ${e(ES_MIN_SOLO[2026])} → ${e(ES_MIN_SOLO[2027])} sin cónyuge y ${e(ES_MIN_CONY[2026])} → ${e(ES_MIN_CONY[2027])} con cónyuge a cargo. Al mes es cálculo nuestro: el año entre ${ES_PAGAS} pagas. La no contributiva: ${e(ES_PNC_2027)} al año. El Ingreso Mínimo Vital depende de cuántos seáis en casa: el decreto no trae la cifra. Fuentes: `,
          `Il BOE dà le minime in euro l'anno. Quelle di vecchiaia con 65 anni o più: ${e(ES_MIN_SOLO[2026])} → ${e(ES_MIN_SOLO[2027])} senza coniuge e ${e(ES_MIN_CONY[2026])} → ${e(ES_MIN_CONY[2027])} con coniuge a carico. Al mese è un nostro calcolo: l'anno diviso ${ES_PAGAS} mensilità. La non contributiva: ${e(ES_PNC_2027)} l'anno. L'Ingreso Mínimo Vital dipende da quanti siete in casa: il decreto non riporta la cifra. Fonti: `,
        )}
        <Fonte f={FUENTES.boe} label="BOE, Real Decreto-ley 46/2026" />
        {" · "}
        <Fonte f={FUENTES.boe2026} label={t("BOE, importes de 2026", "BOE, importi 2026")} />
        {" · "}
        <Fonte f={FUENTES.ssAprobada} label={t("Seguridad Social, 15/12/2026", "Seguridad Social, 15/12/2026")} />
        {" · "}
        <Fonte f={FUENTES.ss13nov} label={t("no contributiva 2026", "non contributiva 2026")} />.
      </p>

      <h3 className="text-base font-semibold mt-8 mb-2">{t("¿Cuánto me sube a mí? Tabla por importe", "Quanto sale la mia? Tabella per importo")}</h3>
      <div className="glass p-3 sm:p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted text-left">
              <th className="font-normal pb-2 pr-2">{t("Cobras hoy", "Prendi oggi")}</th>
              <th className="font-normal pb-2 px-2 text-right">{t("En 2027", "Nel 2027")}</th>
              <th className="font-normal pb-2 px-2 text-right">{t("Más al mes", "In più al mese")}</th>
              <th className="font-normal pb-2 pl-2 text-right">{t("Más al año", "In più l'anno")}</th>
            </tr>
          </thead>
          <tbody>
            {ES_ESEMPI.map((n) => (
              <tr key={n} className="border-t border-white/5">
                <td className="py-2 pr-2 tabular">{e(n)}</td>
                <td className="py-2 px-2 text-right tabular font-semibold text-emerald-300">{e(n + sube(n, ES_GEN))}</td>
                <td className="py-2 px-2 text-right tabular">+{e(sube(n, ES_GEN))}</td>
                <td className="py-2 pl-2 text-right tabular">+{e(sube(n, ES_GEN) * ES_PAGAS)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted mt-3">{t(
        `Pensión contributiva bruta, ${ES_PAGAS} pagas, +${p(ES_GEN)}: cálculo nuestro. Con la pensión media de jubilación (${e(ES_MEDIA_JUB)} en noviembre de 2026) pasas a unos ${e(ES_MEDIA_JUB_2027)}: la Seguridad Social calcula unos ${e(ES_EXTRA_JUB)} más al año. `,
        `Pensione contributiva lorda, ${ES_PAGAS} mensilità, +${p(ES_GEN)}: calcolo nostro. Con la pensione media di vecchiaia (${e(ES_MEDIA_JUB)} a novembre 2026) si passa a circa ${e(ES_MEDIA_JUB_2027)}: la Seguridad Social calcola circa ${e(ES_EXTRA_JUB)} in più l'anno. `,
      )}<Fonte f={FUENTES.ss27nov} label={t("Seguridad Social, 27/11/2026", "Seguridad Social, 27/11/2026")} />.</p>

      <div className="glass p-5 mt-6 border border-cyan/25">
        <h3 className="text-base font-semibold mb-2">📅 {t("¿Cuándo lo notas?", "Quando si vede?")}</h3>
        <ul className="space-y-2 text-sm text-muted">
          <li>{t(
            `El 15/12/2026 el INE dio el IPC de noviembre (${p(ES_IPC_NOV)} anual). Con él se cierra la media de doce meses que manda la ley: ${p(ES_GEN)}.`,
            `Il 15/12/2026 l'INE ha dato l'inflazione di novembre (${p(ES_IPC_NOV)} annua). Con questa si chiude la media di dodici mesi prevista dalla legge: ${p(ES_GEN)}.`,
          )}</li>
          <li>{t(
            "Ese mismo día el Consejo de Ministros aprobó el Real Decreto-ley con la subida. Salió en el BOE el 16/12/2026 y el Congreso lo convalidó el 22/12/2026.",
            "Lo stesso giorno il governo ha approvato il decreto con l'aumento. È uscito nel BOE il 16/12/2026 e il Congreso l'ha confermato il 22/12/2026.",
          )}</li>
          <li>{t(
            "La subida cuenta desde el 1 de enero de 2027: ya va en la pensión de enero.",
            "L'aumento vale dal 1° gennaio 2027: c'è già nella pensione di gennaio.",
          )}</li>
        </ul>
        <p className="text-xs text-muted mt-3">
          {t("Fuentes: ", "Fonti: ")}
          <Fonte f={FUENTES.ine} label="INE" />{" · "}
          <Fonte f={FUENTES.moncloa} label={t("Consejo de Ministros", "Consiglio dei ministri")} />{" · "}
          <Fonte f={FUENTES.boe} label="BOE 16/12/2026" />{" · "}
          <Fonte f={FUENTES.boeConv} label={t("BOE, convalidación", "BOE, convalida")} />{" · "}
          <Fonte f={FUENTES.ley21} label="Ley 21/2021" />{" · "}
          <Fonte f={FUENTES.rdl2_2023} label="Real Decreto-ley 2/2023" />.
        </p>
      </div>

      <p className="text-sm text-muted mt-4">{t(
        `¿A cuántos afecta? ${num(ES_PERSONAS, 1)} millones de personas cobran ${num(ES_PENSIONES, 1)} millones de pensiones contributivas. Hay que sumar ${num(ES_CLASES_PASIVAS)} pensionistas de Clases Pasivas (funcionarios del Estado). Con mínimas, no contributivas e IMV se revalorizan unos ${num(ES_TOT_PENSIONES, 1)} millones de pensiones y prestaciones. La pensión media del sistema gana unos ${e(ES_EXTRA_SIST)} al año.`,
        `A quanti tocca? ${num(ES_PERSONAS, 1)} milioni di persone prendono ${num(ES_PENSIONES, 1)} milioni di pensioni contributive. In più ${num(ES_CLASES_PASIVAS)} pensionati statali (Clases Pasivas). Con minime, non contributive e IMV salgono circa ${num(ES_TOT_PENSIONES, 1)} milioni di pensioni e sussidi. La pensione media del sistema guadagna circa ${e(ES_EXTRA_SIST)} l'anno.`,
      )}</p>
      <p className="text-sm text-muted mt-2">{t(
        `Las mínimas las cobran ${num(ES_PERS_MIN, 1)} millones de personas, la no contributiva ${num(ES_PERS_PNC)} y el IMV llega a ${num(ES_PERS_IMV, 1)} millones (Seguridad Social, 27/11/2026).`,
        `Le minime le prendono ${num(ES_PERS_MIN, 1)} milioni di persone, la non contributiva ${num(ES_PERS_PNC)} e l'IMV arriva a ${num(ES_PERS_IMV, 1)} milioni (Seguridad Social, 27/11/2026).`,
      )}</p>
    </section>
  );

  const italia = (
    <section className="country-it mt-10" id="italia">
      <h2 className="text-lg md:text-xl font-semibold">🇮🇹 {t("Revalorización de las pensiones 2027 en Italia", "Rivalutazione pensioni 2027: la tabella")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        `Euros brutos al mes. Subida provisional del ${p(IT_PEREQ)} desde el 1 de enero de 2027.`,
        `Euro lordi al mese. Aumento provvisorio del ${p(IT_PEREQ)} dal 1° gennaio 2027.`,
      )}</p>
      <div className="glass p-3 sm:p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted text-left">
              <th className="font-normal pb-2 pr-2">{t("Cobras hoy", "Prendi oggi")}</th>
              <th className="font-normal pb-2 px-2 text-right">{t("En 2027", "Nel 2027")}</th>
              <th className="font-normal pb-2 px-2 text-right">{t("Más al mes", "In più al mese")}</th>
              <th className="font-normal pb-2 pl-2 text-right">{t("Más al año", "In più l'anno")}</th>
            </tr>
          </thead>
          <tbody>
            {IT_ESEMPI.map((n) => (
              <tr key={n} className="border-t border-white/5">
                <td className="py-2 pr-2 tabular">{e(n)}</td>
                <td className="py-2 px-2 text-right tabular font-semibold text-emerald-300">{e(n + sube(n, IT_PEREQ))}</td>
                <td className="py-2 px-2 text-right tabular">+{e(sube(n, IT_PEREQ))}</td>
                <td className="py-2 pl-2 text-right tabular">+{e(Math.round(sube(n, IT_PEREQ) * IT_MENS * 100) / 100)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted mt-3">
        {t(
          `Cálculo nuestro: +${p(IT_PEREQ)} entero, 13 pagas. Vale hasta 4 veces la mínima del INPS, por eso la tabla para en ${e(IT_ESEMPI[IT_ESEMPI.length - 1])}. Fuente del porcentaje: `,
          `Calcolo nostro: +${p(IT_PEREQ)} pieno, 13 mensilità. Vale fino a 4 volte il minimo INPS, per questo la tabella si ferma a ${e(IT_ESEMPI[IT_ESEMPI.length - 1])}. Fonte della percentuale: `,
        )}
        <Fonte f={FUENTES.gu} label={t("Gazzetta Ufficiale n. 274, 24/11/2026", "Gazzetta Ufficiale n. 274, 24/11/2026")} />.
      </p>

      <h3 className="text-base font-semibold mt-8 mb-2">{t("¿Sube igual para todos? No", "Sale uguale per tutti? No")}</h3>
      <div className="glass p-4 space-y-2 text-sm">
        <p className="flex justify-between gap-3"><span>{t("Hasta 4 veces la mínima", "Fino a 4 volte il minimo")}</span><span className="tabular font-semibold text-emerald-300">100% → +{p(IT_PEREQ)}</span></p>
        <p className="flex justify-between gap-3"><span>{t("La parte entre 4 y 5 veces", "La parte tra 4 e 5 volte")}</span><span className="tabular font-semibold">90% → +{num(Math.round(IT_PEREQ * 0.9 * 100) / 100, 2)}%</span></p>
        <p className="flex justify-between gap-3"><span>{t("La parte por encima de 5 veces", "La parte sopra 5 volte")}</span><span className="tabular font-semibold">75% → +{p(Math.round(IT_PEREQ * 0.75 * 100) / 100)}</span></p>
      </div>
      <p className="text-sm text-muted mt-3">{t(
        `Va por tramos, como el IRPF: solo la parte que pasa el umbral sube menos. Para hacerte una idea: 4 veces la mínima de hoy (${e(IT_TM_2026)}) son ${e(IT_4X_OGGI)} brutos al mes. El umbral exacto de 2027 lo publicará el INPS en su circular.`,
        `Va a scaglioni, come l'IRPEF: sale di meno solo la parte sopra la soglia. Per darti un'idea: 4 volte il minimo di oggi (${e(IT_TM_2026)}) fa ${e(IT_4X_OGGI)} lordi al mese. La soglia esatta del 2027 la scriverà l'INPS nella sua circolare.`,
      )}</p>
      <p className="text-xs text-muted mt-2">
        {t("Reglas de la ley 160/2019, art. 1, apartado 478. Fuente: ", "Regole della legge 160/2019, art. 1, comma 478. Fonte: ")}
        <Fonte f={FUENTES.camera} label={t("Cámara de Diputados de Italia", "Camera dei deputati, Temi")} />
        {t(
          ". Son las reglas en vigor hoy. Los Presupuestos 2027 pueden cambiarlas: la Cámara de Diputados italiana los aprobó el 22/12/2026 y falta el Senado. Si las cambian, lo pondremos aquí.",
          ". Sono le regole in vigore oggi. La Manovra 2027 può cambiarle: la Camera l'ha approvata il 22/12/2026 e manca il Senato. Se le cambia, lo scriviamo qui.",
        )}
      </p>

      <div className="grid sm:grid-cols-2 gap-3 mt-6">
        <div className="glass p-4">
          <h3 className="text-sm font-semibold">{t("Pensión mínima 2027 en Italia", "Pensione minima 2027")}</h3>
          <p className="tabular text-2xl font-semibold text-emerald-300 mt-1">{e(IT_TM_2027)}</p>
          <p className="text-xs text-muted mt-1">{t(
            `Cálculo nuestro, provisional: ${e(IT_TM_2026)} de 2026 + ${p(IT_PEREQ)}. Son ${e(IT_TM_DIFF)} más al mes. La cifra oficial llega con la circular del INPS, que a 26/12/2026 aún no ha salido.`,
            `Calcolo nostro, provvisorio: ${e(IT_TM_2026)} del 2026 + ${p(IT_PEREQ)}. Sono ${e(IT_TM_DIFF)} in più al mese. La cifra ufficiale arriva con la circolare INPS, che al 26/12/2026 non è ancora uscita.`,
          )}</p>
          <p className="text-xs text-muted mt-2">{t(
            `Ojo: en 2026 quien cobraba la mínima tuvo además ${num(IT_EXTRA_MIN_2026, 1)} puntos extra (ley 207/2024). Esa ley lo prevé solo para 2025 y 2026: para 2027 haría falta una ley nueva.`,
            `Attenzione: nel 2026 chi prendeva il minimo ha avuto anche ${num(IT_EXTRA_MIN_2026, 1)} punti in più (legge 207/2024). Quella legge lo prevede solo per il 2025 e il 2026: per il 2027 serve una legge nuova.`,
          )}</p>
          <p className="text-xs text-muted mt-2"><Fonte f={FUENTES.inps2026} label={t("INPS, mínima 2026", "INPS, minimo 2026")} />{" · "}<Fonte f={FUENTES.camera} label={t("Cámara, ley 207/2024", "Camera, legge 207/2024")} /></p>
        </div>
        <div className="glass p-4 border border-cyan/25">
          <h3 className="text-sm font-semibold">📅 {t("¿Cuándo llega?", "Quando arriva?")}</h3>
          <p className="text-sm text-muted mt-1">{t(
            "Con la pensión de enero de 2027: el día 4 en Correos y el 5 en el banco (INPS, 18/12/2026). La subida llega ya para todos, también para las pensiones altas: el INPS lo confirmó el 11/11/2026. Si los Presupuestos cambian las reglas, la diferencia se ajusta después.",
            "Con la pensione di gennaio 2027: il 4 gennaio alle Poste, il 5 in banca (INPS, 18/12/2026). L'aumento c'è subito per tutti, anche per le pensioni alte: l'INPS l'ha confermato l'11/11/2026. Se la Manovra cambia le regole, la differenza si sistema dopo con un conguaglio.",
          )}</p>
          <p className="text-sm text-muted mt-2">{t(
            `¿Y si la inflación real sale distinta? El ${p(IT_PEREQ)} usa una estimación del ISTAT para octubre, noviembre y diciembre. La diferencia se ajusta en 2028. La de 2026 (${p(IT_PEREQ_2026)}) ya es definitiva y coincide con la provisional: no hay nada que devolver ni que cobrar.`,
            `E se l'inflazione vera è diversa? Il ${p(IT_PEREQ)} usa una stima ISTAT per ottobre, novembre e dicembre. La differenza si sistema nel 2028 (conguaglio). Quella del 2026 (${p(IT_PEREQ_2026)}) è definitiva e uguale alla provvisoria: niente da restituire né da avere.`,
          )}</p>
          <p className="text-xs text-muted mt-2"><Fonte f={FUENTES.gu} label={t("Gazzetta Ufficiale, decreto 13/11/2026", "Gazzetta Ufficiale, DM 13/11/2026")} />{" · "}<Fonte f={FUENTES.inpsGennaio} label="INPS, 11/11/2026" />{" · "}<Fonte f={FUENTES.inpsCedolino} label="INPS, 18/12/2026" /></p>
        </div>
      </div>
    </section>
  );

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src={it ? "/photos/italy.jpg" : "/photos/spain.jpg"}
          alt={t("España", "Italia")}
          kicker={t("👵 Pensiones · enero 2027", "👵 Pensioni · gennaio 2027")}
          title={t("¿CUÁNTO SUBEN LAS", "QUANTO AUMENTANO LE")}
          highlight={t("PENSIONES EN 2027?", "PENSIONI NEL 2027?")}
          stat={`+${p(it ? IT_PEREQ : ES_GEN)}`}
          statLabel={t("pensiones contributivas, desde el 1 de enero", "rivalutazione provvisoria dal 1° gennaio")}
          accent="#34d399"
          accent2="#22d3ee"
        />
      </div>

      <header className="pt-4">
        <Aggiornato
          date={it ? DATA_IT : DATA_ES}
          source={it ? "Gazzetta Ufficiale" : "BOE"}
          sourceUrl={it ? FUENTES.gu.url : FUENTES.boe.url}
          locale={it ? "it" : "es"}
        />
        {/* La risposta diretta va in alto: è quella che citano Google e le IA. */}
        <p className="text-base md:text-lg max-w-2xl mt-3">{risposta}</p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Piensa en la compra. Si este año todo cuesta un poco más, tu pensión tiene que subir lo mismo para que sigas llenando el carro igual.",
            "Pensa alla spesa. Se quest'anno tutto costa un po' di più, la pensione deve salire uguale, così il carrello resta pieno come prima.",
          )}</p>
          <p>{t(
            `Eso hace la ley cada enero. En España la subida es la media de los precios de los últimos doce meses: ${p(ES_GEN)}. En Italia es la inflación del año, todavía estimada: ${p(IT_PEREQ)}.`,
            `È quello che fa la legge ogni gennaio. In Italia l'aumento è l'inflazione dell'anno, ancora stimata: ${p(IT_PEREQ)}. In Spagna è la media dei prezzi degli ultimi dodici mesi: ${p(ES_GEN)}.`,
          )}</p>
          <p>{t(
            `El truco: las pensiones más bajas no suben igual. En España las mínimas suben más, hasta un ${p(ES_CONY)}. En Italia las más altas suben menos, porque por encima de 4 veces la mínima una parte no se revaloriza entera.`,
            `Il trucco: le pensioni non salgono tutte uguali. In Italia quelle alte salgono meno, perché sopra 4 volte il minimo una parte non si rivaluta per intero. In Spagna, al contrario, le minime salgono di più: fino al ${p(ES_CONY)}.`,
          )}</p>
        </SimpleExplainer>
      </div>

      {/* I quattro numeri */}
      <div className="country-flip grid grid-cols-2 gap-3 mt-6">
        <div className="country-es glass p-4 text-center">
          <p className="tabular text-xl md:text-2xl font-semibold text-emerald-300">+{p(ES_GEN)}</p>
          <p className="text-[11px] text-muted mt-1">{t("pensiones contributivas en España", "pensioni contributive in Spagna")}</p>
        </div>
        <div className="country-es glass p-4 text-center">
          <p className="tabular text-xl md:text-2xl font-semibold text-cyan">{t("hasta", "fino al")} +{p(ES_CONY)}</p>
          <p className="text-[11px] text-muted mt-1">{t("pensiones mínimas en España", "pensioni minime in Spagna")}</p>
        </div>
        <div className="country-it glass p-4 text-center">
          <p className="tabular text-xl md:text-2xl font-semibold text-emerald-300">+{p(IT_PEREQ)}</p>
          <p className="text-[11px] text-muted mt-1">{t("pensiones en Italia (provisional)", "pensioni in Italia (provvisorio)")}</p>
        </div>
        <div className="country-it glass p-4 text-center">
          <p className="tabular text-xl md:text-2xl font-semibold text-cyan">{e(IT_TM_2027)}</p>
          <p className="text-[11px] text-muted mt-1">{t("mínima en Italia 2027 (cálculo nuestro)", "minimo INPS 2027 (calcolo nostro)")}</p>
        </div>
      </div>

      <section className="mt-8" data-claro="detail">
        <h2 className="text-lg md:text-xl font-semibold mb-3">🧮 {t("Calcula tu pensión de 2027", "Calcola la tua pensione 2027")}</h2>
        <Calcolatrice it={it} />
      </section>

      {/* Il paese della pagina va per primo */}
      <div className="country-flip flex flex-col">
        {spagna}
        {italia}
      </div>

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `👵 Las pensiones suben un ${p(ES_GEN)} en enero de 2027 y las mínimas hasta un ${p(ES_CONY)}. La tabla, con datos de la Seguridad Social`,
        `👵 Dal 1° gennaio 2027 le pensioni salgono del ${p(IT_PEREQ)}, ma non per tutti uguale. La tabella con i dati ufficiali`,
      )} />

      {/* FAQ: stesso testo del JSON-LD */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {faq.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/quanto-prende-un-pensionato/" : "/cuanto-cobra-un-jubilado/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto cobra un jubilado? →", "Quanto prende un pensionato? →")}
        </Link>
        <Link href={it ? "/spesa-pensioni/" : "/gasto-pensiones/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Cuánto gasta España en pensiones?", "Quanto spende l'Italia in pensioni?")}
        </Link>
        <Link href={it ? "/come-lavoriamo/" : "/metodologia/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Cómo trabajamos", "Come lavoriamo")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

// FAQ e risposta arrivano dal server (./dati.ts): così il JSON-LD e quello che si vede
// sono lo stesso testo.
export default function PensioniClient({ locale, faq, risposta }: { locale?: "es" | "it"; faq: Faq[]; risposta: string }) {
  return (
    <LocaleProvider force={locale}>
      <Inner faq={faq} risposta={risposta} />
    </LocaleProvider>
  );
}
