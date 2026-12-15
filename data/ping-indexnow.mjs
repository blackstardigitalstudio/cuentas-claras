// Avisa a los buscadores (IndexNow: Bing, Yandex, Seznam, Naver…) de que unas
// páginas cambiaron → las vuelven a leer antes.
// Protocolo: https://www.indexnow.org/documentation
//
// Dos modos (variable INDEXNOW_MODE):
// - "fresh" (por defecto, el del cron cada 2 h): solo lo que cambia de verdad
//   en cada refresco — portada, escándalos/scandali y los dos RSS.
//   IndexNow pide avisar de URLs CAMBIADAS: mandar 1.300 iguales cada 2 horas
//   es ruido y puede hacer que el buscador nos haga menos caso.
// - "full" (ejecución manual): todo el sitemap, como antes.

const SITE = process.env.SITE_URL || "https://www.cuentas-clara.com";
const KEY = "7f3c1e9a2b4d6f8091a2b3c4d5e6f7a8";
const MODE = (process.env.INDEXNOW_MODE || "fresh").toLowerCase() === "full" ? "full" : "fresh";

// Las páginas que se rehacen con cada refresco de noticias (leen news.json).
// La portada "/" es la misma para ES e IT (el idioma lo pone el navegador).
// "/italia/" NO va: es la ficha de datos de Italia y no lleva noticias.
const FRESH_PATHS = [
  "/",
  "/escandalos/",
  "/scandali-soldi-pubblici/",
  "/rss.xml",
  "/rss-it.xml",
];

async function urlsFromSitemap() {
  const sm = await fetch(`${SITE}/sitemap.xml`, { headers: { "user-agent": "CuentasClarasIndexNow/1.0" } });
  if (!sm.ok) throw new Error(`sitemap ${sm.status}`);
  const xml = await sm.text();
  const list = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!list.length) throw new Error("sin URLs en el sitemap");
  return list;
}

async function main() {
  const urlList = MODE === "full" ? await urlsFromSitemap() : FRESH_PATHS.map((p) => `${SITE}${p}`);

  const host = new URL(SITE).host;
  const body = { host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList };
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(`IndexNow (${MODE}): enviadas ${urlList.length} URLs de ${host} → HTTP ${r.status}`);
  // 200 = recibido; 202 = recibido, clave aún por validar. El resto es un fallo.
  if (r.status !== 200 && r.status !== 202) {
    throw new Error(`respuesta ${r.status}: ${(await r.text()).slice(0, 200)}`);
  }
}
main().catch((e) => { console.error("IndexNow ERROR:", e.message); process.exit(1); });
