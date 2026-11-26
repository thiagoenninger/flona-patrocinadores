// Validação visual do Projeto 02. As cenas são fixas e controladas pelo scroll, então em vez de uma captura
// de página inteira o script fotografa cada seção no ponto em que ela está assentada.
// Uso: npm run build && npm run preview  (em outro terminal)  e depois:
//      node scripts/screenshots.mjs [url] [pasta-de-saida]
import { chromium } from "playwright";
import fs from "node:fs";

const url = process.argv[2] || "http://localhost:4174/";
const out = process.argv[3] || "screenshots";
fs.mkdirSync(out, { recursive: true });

const viewports = [[1920, 1080], [1440, 900], [768, 1024], [390, 844]];
// [nome, seletor, fração do percurso da seção (0 = topo no topo da tela; 1 = fim da seção no fim da tela)]
const shots = [
  ["01-abertura", "#inicio", 0],
  ["02-abertura-saida", "#inicio", 0.7],
  ["03-patrimonio", ".mem", 1],
  ["04-territorio", ".berco", 0.45],
  ["06-preservar", ".tr", 1],
  ["07-programa", "#programa", 0.75],
  ["08-projetos", "#projetos", 0.3],
  ["09-impacto", ".spi", 0.45],
  ["10-impactos", ".imp", 0.6],
  ["11-instituicoes", "#instituicoes", 0.8],
  ["12-convite-final", "#patrocinio", 1],
];

const browser = await chromium.launch();
const problems = [];

async function scrollTo(page, sel, frac) {
  await page.evaluate(([s, f]) => {
    const el = document.querySelector(s);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo(0, Math.round(top + span * f));
  }, [sel, frac]);
  await page.waitForTimeout(1400); // scrub e revelações assentam
}

for (const [width, height] of viewports) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") problems.push(`${width}px console ${m.type()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`${width}px pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`${width}px request failed: ${r.url()}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  // Percorre a página uma vez para carregar imagens e registrar os gatilhos.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += height) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
  for (const [name, sel, frac] of shots) {
    await scrollTo(page, sel, frac);
    await page.screenshot({ path: `${out}/${width}x${height}-${name}.png` });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) problems.push(`${width}px horizontal overflow: ${overflow}px`);
  await page.close();
}

// Fluxo da CTA: aba do projeto → "Tenho interesse" → convite final com o projeto marcado.
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
const before = await page.getAttribute(".fim__actions .btn--solid", "href");
await scrollTo(page, "#projetos", 0.3);
await page.click("#projeto-tab-casa-de-armas-brancas");
await page.waitForTimeout(500);
await page.click("#projeto-casa-de-armas-brancas .sp__interest");
await page.waitForTimeout(2600);
const after = await page.getAttribute(".fim__actions .btn--solid", "href");
const mail = await page.getAttribute(".fim__actions .btn--ghost", "href");
const checked = decodeURIComponent(after).includes("Casa de Armas Brancas") ? "casa-de-armas-brancas" : null;
const focused = await page.evaluate(() => document.activeElement?.id);
const ctaVisible = await page.evaluate(() => {
  const r = document.querySelector(".fim__actions .btn--solid").getBoundingClientRect();
  return r.top >= 0 && r.bottom <= innerHeight && getComputedStyle(document.querySelector(".fim__cta")).opacity > 0.9;
});
await page.screenshot({ path: `${out}/1440x900-cta-com-projeto.png` });
await browser.close();

const report = {
  whatsappPadrao: decodeURIComponent(before),
  whatsappComProjeto: decodeURIComponent(after),
  mailto: decodeURIComponent(mail),
  projetoMarcado: checked,
  focoAposEscolha: focused,
  botaoVisivelAposEscolha: ctaVisible,
  problemas: problems,
};
fs.writeFileSync(`${out}/relatorio-validacao.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
