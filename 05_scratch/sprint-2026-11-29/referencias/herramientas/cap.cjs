/* Capturas de webs de referencia en hermes-node. Uso (en el HP): node cap.cjs lista.json
   lista.json: [{ "nombre": "f1_marca_pantalla", "url": "https://…", "vista": "escritorio|movil" (def. escritorio),
                  "completa": true|false (def. false: solo la ventana), "altoMax": 5000, "espera": 2500,
                  "scrollY": 0, "clics": ["texto visible o selector CSS", …], "selector": "CSS a recortar (opcional)" }]
   Salida: out/<nombre>.jpg y una línea JSON por captura con título, URL final, estado HTTP y texto inicial (para detectar bloqueos). */
const path = require("path"), os = require("os"), fs = require("fs");
const PW = process.env.PW_CORE || path.join(os.homedir(), "Projects/epi10-con540/node_modules/playwright-core");
const CHROME = process.env.CHROME || path.join(os.homedir(), ".cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell");
const { chromium } = require(PW);
const lista = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const OUT = path.resolve(__dirname, "out");
const VISTAS = { escritorio: { width: 1440, height: 900, dsf: 1 }, movil: { width: 390, height: 844, dsf: 2, movil: true } };
const UA_M = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1";
const UA_D = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36";
const COOKIES = ["Accept all", "Accept All", "Accept all cookies", "Accept All Cookies", "Accept", "Aceptar todas", "Aceptar todo", "Aceptar", "Allow all", "Allow All", "I agree", "Agree", "Got it", "OK", "Alle akzeptieren", "Tout accepter", "Reject all", "Rechazar todo"];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: CHROME, args: ["--disable-dev-shm-usage", "--disable-gpu"] });
  for (const it of lista) {
    const v = VISTAS[it.vista || "escritorio"];
    const r = { nombre: it.nombre, url: it.url };
    const fj = path.join(OUT, it.nombre + ".json");
    if (fs.existsSync(fj) && fs.existsSync(path.join(OUT, it.nombre + ".jpg"))) { console.log(fs.readFileSync(fj, "utf8").trim()); continue; } // ya hecha por el otro trabajador
    let ctx;
    try {
      ctx = await b.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.dsf, isMobile: !!v.movil, hasTouch: !!v.movil,
        userAgent: v.movil ? UA_M : UA_D, locale: it.locale || "en-US", reducedMotion: "reduce" });
      const p = await ctx.newPage();
      let resp;
      for (let i = 0; i < 3; i++) { try { resp = await p.goto(it.url, { waitUntil: "domcontentloaded", timeout: 60000 }); break; } catch (e) { if (i === 2) throw e; await p.waitForTimeout(3000); } }
      r.estado = resp ? resp.status() : null;
      await p.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
      await p.waitForTimeout(it.espera || 2500);
      for (const t of COOKIES) {
        const el = p.getByRole("button", { name: t, exact: true }).first();
        if (await el.isVisible().catch(() => false)) { await el.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(800); break; }
      }
      for (const c of it.clics || []) {
        const el = /^[.#\[]|^[a-z]+[.#\[]/.test(c) ? p.locator(c).first() : p.getByText(c, { exact: false }).first();
        await el.click({ timeout: 8000 }).catch((e) => { (r.avisos = r.avisos || []).push("clic falló: " + c); });
        await p.waitForTimeout(1500);
      }
      if (it.completa) { // provoca la carga diferida
        const h = await p.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < Math.min(h, it.altoMax || 5000); y += 700) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(250); }
        await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(400);
      }
      if (it.scrollY) { await p.evaluate((y) => window.scrollTo(0, y), it.scrollY); await p.waitForTimeout(900); }
      r.titulo = await p.title(); r.urlFinal = p.url();
      r.alto = await p.evaluate(() => document.documentElement.scrollHeight);
      r.texto = (await p.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 300)));
      const f = path.join(OUT, it.nombre + ".jpg");
      const op = { path: f, type: "jpeg", quality: 78 };
      if (it.selector) await p.locator(it.selector).first().screenshot(op);
      else if (it.completa) await p.screenshot({ ...op, clip: { x: 0, y: 0, width: v.width, height: Math.min(r.alto, it.altoMax || 5000) }, fullPage: true });
      else await p.screenshot(op);
      r.ok = true; r.kb = Math.round(fs.statSync(f).size / 1024);
    } catch (e) { r.ok = false; r.error = String(e.message).split("\n")[0].slice(0, 200); }
    if (ctx) await ctx.close().catch(() => {});
    if (r.ok) fs.writeFileSync(fj, JSON.stringify(r));
    console.log(JSON.stringify(r));
  }
  await b.close();
})();
