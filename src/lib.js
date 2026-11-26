import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Refresh automático só em resize/visibilidade. Cada refresh do ScrollTrigger rola até 0 e volta para medir;
// se isso acontece antes de o navegador restaurar a posição (recarregar/voltar), o Chrome cancela a
// restauração nativa. Por isso os refreshes da inicialização esperam a restauração (ver abaixo).
ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,resize" });

// Condições usadas com gsap.matchMedia: a animação é recriada quando mudam.
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  small: "(max-width: 767px)",
};
export const ALL = { motion: MQ.motion, reduce: MQ.reduce, small: MQ.small };
export const prefersReduced = () => window.matchMedia(MQ.reduce).matches;

export const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

// Imagens grandes pré-carregadas em segundo plano depois do load.
export const PRELOAD = [
  "casa-da-guarda/salao.webp",
  "edificio-represa-1217.webp",
  "casa-da-guarda/complexo.webp",
  "mapa-localizacao-1338.webp",
];

/* ─────────────────────────── Sincronização com o scroll ───────────────────────────
   A restauração de posição do navegador é preservada (não usamos scrollRestoration manual).
   1. Em recarregar/voltar, nada chama scroll antes de o navegador restaurar a posição: os refreshes
      ficam pendentes até o primeiro "scroll" (a restauração) ou a primeira interação do visitante.
   2. Enquanto a página inicializa, tudo assume o estado da posição atual: revelações já ultrapassadas
      aparecem prontas e as timelines com scrub saltam direto ao progresso certo, sem "correr atrás". */
let booting = true;
export const isBooting = () => booting;

const navType = performance.getEntriesByType?.("navigation")?.[0]?.type || "navigate";
let restored = navType === "navigate"; // carga nova: não há posição a restaurar
let loaded = document.readyState === "complete";
let refreshPending = false;

function settleScrubs() {
  ScrollTrigger.getAll().forEach((st) => {
    const tween = st.getTween && st.getTween();
    if (tween) tween.progress(1);
  });
}

function safeRefresh() {
  if (restored) ScrollTrigger.refresh();
  else refreshPending = true;
}

function maybeEndBoot() {
  if (!booting || !restored || !loaded) return;
  requestAnimationFrame(() => {
    // Com a posição já restaurada, um refresh único mede tudo com o layout final e acerta os estados
    // (ex.: cabeçalho fora da abertura) — sem risco de cancelar a restauração do navegador.
    refreshPending = false;
    ScrollTrigger.refresh();
    settleScrubs();
    requestAnimationFrame(() => { settleScrubs(); booting = false; });
  });
}

function markRestored() {
  if (restored) return;
  restored = true;
  maybeEndBoot();
}
if (!restored) {
  window.addEventListener("scroll", markRestored, { once: true, passive: true });
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((e) => window.addEventListener(e, markRestored, { once: true, passive: true }));
}
if (!loaded) window.addEventListener("load", () => { loaded = true; maybeEndBoot(); }, { once: true });
else maybeEndBoot();

ScrollTrigger.addEventListener("refresh", () => { if (booting) settleScrubs(); });

// Retorno pelo histórico (bfcache): a página volta exatamente como estava; só recalcula e assenta.
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  ScrollTrigger.refresh();
  settleScrubs();
});

// Mudanças de layout (imagens, fontes, conteúdo) recalculam os gatilhos — sem setTimeout.
// A primeira notificação (o próprio observe) é ignorada: as posições já foram medidas na criação.
let roFrame = 0;
let roPrimed = false;
const ro = new ResizeObserver(() => {
  if (!roPrimed) { roPrimed = true; return; }
  if (roFrame) return;
  roFrame = requestAnimationFrame(() => { roFrame = 0; safeRefresh(); });
});
export function observeLayout(el) { if (el) ro.observe(el); }

/* will-change só enquanto a cena está ativa (evita camadas de GPU presas no celular). */
export const layer = (targets) => ({
  onToggle: (self) => {
    gsap.utils.toArray(targets).forEach((el) => { el.style.willChange = self.isActive ? "transform" : ""; });
  },
});

/* Garante download e decodificação das imagens de uma seção antes de ela chegar à tela. */
export function primeImages(section) {
  if (!section) return;
  ScrollTrigger.create({
    trigger: section, start: "top bottom+=150%", once: true,
    onEnter: () => section.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decode?.().catch(() => {});
    }),
  });
}

/* Abertura pronta: a foto principal decodificada. Abertura e cabeçalho entram juntos, sem delay fixo. */
let heroIsReady = false;
const heroWaiters = [];
export function onHeroReady(cb) { if (heroIsReady) cb(); else heroWaiters.push(cb); }
export function markHeroReady() {
  if (heroIsReady) return;
  heroIsReady = true;
  heroWaiters.splice(0).forEach((cb) => cb());
}

/* Revelação de blocos (fade + deslocamento), disparada pelo scroll e reversível.
   Na inicialização, o que já foi ultrapassado assume o estado final na hora. */
export function reveal(targets, { y = 32, start = "top 88%", duration = 0.9 } = {}) {
  gsap.utils.toArray(targets).forEach((el) => {
    const tw = gsap.fromTo(el, { opacity: 0, y }, { opacity: 1, y: 0, duration, ease: "power3.out", paused: true });
    ScrollTrigger.create({
      trigger: el, start, end: "max",
      onEnter: () => (booting ? tw.progress(1) : tw.play()),
      onLeaveBack: () => tw.reverse(),
    });
  });
}

/* Entrada palavra por palavra (componente Words). k = 0 em movimento reduzido: só opacidade. */
export function wordsFrom(k) {
  return { yPercent: 105 * k, opacity: k ? 1 : 0 };
}
export function revealWords(root, { k = 1, start = "top 85%", stagger = 0.045 } = {}) {
  const words = root.querySelectorAll(".w__i");
  if (!words.length) return;
  const tw = gsap.fromTo(words, wordsFrom(k), {
    yPercent: 0, opacity: 1, duration: 0.85, ease: "power3.out", stagger, paused: true,
  });
  ScrollTrigger.create({
    trigger: root, start, end: "max",
    onEnter: () => (booting ? tw.progress(1) : tw.play()),
    onLeaveBack: () => tw.reverse(),
  });
}

/* Leva o visitante ao convite final já revelado (fim da cena fixa). */
export function goToClosing() {
  const el = document.getElementById("patrocinio");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - window.innerHeight;
  window.scrollTo({ top, behavior: prefersReduced() ? "auto" : "smooth" });
}

/* Rolagem suave até um capítulo (indicador lateral e abas). */
export function scrollToY(y) {
  window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: prefersReduced() ? "auto" : "smooth" });
}

export { gsap, ScrollTrigger, useGSAP };
