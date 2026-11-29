/* Capturas de la maqueta «elige tu camino». Uso: node capturar.cjs [BASE]   (BASE por defecto: http://localhost:4112)
   Salida: ../maqueta/capturas/NN_nombre_{movil,tableta,escritorio}.png · avisa de desbordes a lo ancho y de errores de JavaScript. */
const path = require("path"), os = require("os"), fs = require("fs");
const PW = process.env.PW_CORE || path.join(os.homedir(), ".nvm/versions/node/v22.22.0/lib/node_modules/brandmd/node_modules/playwright-core");
const CHROME = process.env.CHROME || path.join(os.homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const { chromium } = require(PW);
const BASE = process.argv[2] || "http://localhost:4112";
const OUT = path.resolve(__dirname, "../maqueta/capturas");
const VISTAS = { movil: { width: 390, height: 844, dsf: 2 }, tableta: { width: 820, height: 1180, dsf: 1.5 }, escritorio: { width: 1440, height: 900, dsf: 1 } };
const P = [
  ["01", "portada", "index.html", null, { soloVentana: true }],
  ["02", "camino_gemelo", "index.html?camino=gemelo"],
  ["03", "camino_descanso", "index.html?camino=preocupa.area-descanso"],
  ["04", "camino_descanso_piezas", "index.html?camino=preocupa.area-descanso&piezas=1"],
  ["05", "camino_farmacia_hombre", "index.html?camino=farmacia&figura=hombre"],
  ["06", "texto_libre", "index.html", async (p) => { await p.fill("#q", "duermo mal desde hace meses"); await p.press("#q", "Enter"); await p.waitForSelector(".entendido"); }],
  ["07", "camino_empezar", "index.html?camino=gemelo.empezar"],
  ["08", "cuenta", "cuenta.html?puerta=orientacion&camino=gemelo.empezar"],
  ["09", "analitica", "analitica.html"],
];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: CHROME });
  let avisos = 0;
  for (const [v, cfg] of Object.entries(VISTAS)) {
    const ctx = await b.newContext({ viewport: { width: cfg.width, height: cfg.height }, deviceScaleFactor: cfg.dsf, reducedMotion: "reduce" });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => { avisos++; console.log("ERROR JS", v, e.message); });
    p.on("console", (m) => { if (m.type() === "error") { avisos++; console.log("consola", v, m.text()); } });
    for (const [n, nombre, url, accion, op] of P) {
      if (v === "tableta" && !["01", "03"].includes(n)) continue;
      await p.goto(BASE + "/" + url, { waitUntil: "networkidle" });
      if (accion) await accion(p);
      await p.waitForTimeout(350);
      const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (d > 0) { avisos++; console.log("DESBORDE", v, nombre, d + "px"); }
      if (!(op && op.soloVentana)) await p.evaluate(() => window.scrollTo(0, 0));
      await p.screenshot({ path: path.join(OUT, `${n}_${nombre}_${v}.png`), fullPage: !(op && op.soloVentana) });
    }
    await ctx.close();
  }
  await b.close();
  console.log(avisos ? avisos + " avisos" : "Sin desbordes ni errores de JavaScript");
})();
