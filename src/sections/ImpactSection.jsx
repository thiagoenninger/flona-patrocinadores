import { useRef } from "react";
import { gsap, useGSAP, reveal, revealWords, wordsFrom, layer, primeImages, ALL, asset } from "../lib";
import Kicker from "../components/Kicker";
import Words from "../components/Words";

const IMPACTS = [
  "Preservação do patrimônio histórico brasileiro",
  "Ampliação do acesso gratuito à cultura",
  "Educação patrimonial",
  "Aproximação entre escolas, visitantes e comunidades",
  "Valorização da memória industrial",
  "Promoção da arte e da sustentabilidade",
];

/* ───────── Convite: a paisagem fixa, o texto entra e sai ───────── */
function Convite() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, ...layer(q(".spi__photo img")) },
      })
        // parallax sutil: a foto se aproxima e desliza levemente enquanto o texto entra
        .fromTo(q(".spi__photo img"), { scale: 1 + 0.06 * k, yPercent: -2 * k }, { scale: 1 + 0.12 * k, yPercent: 2 * k, duration: 8 }, 0)
        .fromTo(q(".spi__shade"), { opacity: 0.2 }, { opacity: 0.78, duration: 1.4 }, 0.6)
        .fromTo(q(".spi__kicker"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.6)
        .set(q(".spi__title"), { opacity: 1 }, 1.8)
        .fromTo(q(".spi__title .w__i"), wordsFrom(k), { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out" }, 1.8)
        .fromTo(q(".spi__sub"), { opacity: 0, y: 20 * k }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 2.8)
        // permanece legível até a cena sair pelo scroll — sem trecho escuro vazio antes da lista
        .to({}, { duration: 2.2 });
    });
    primeImages(root.current);
  }, { scope: root });

  return (
    <section className="spi" ref={root} data-theme="dark" aria-labelledby="impacto-titulo">
      <div className="stage spi__stage">
        <div className="spi__photo">
          <img className="cover" src={asset("casa-da-guarda/complexo.webp")} loading="lazy" decoding="async" width="2000" height="1334"
               alt="Edificações históricas de pedra e tijolo na Floresta Nacional de Ipanema" />
        </div>
        <div className="spi__shade" aria-hidden="true" />
        <div className="spi__content">
          <Kicker n="05" label="O impacto do patrocínio" className="spi__kicker" />
          <h2 id="impacto-titulo" className="spi__title t-hero"><Words text="Faça parte dessa transformação." /></h2>
          <p className="spi__sub t-sub">
            Pessoas físicas e empresas podem apoiar o <b>Viva Flona Ipanema</b> por meio da Lei Rouanet ou com aporte
            direto de recursos, contribuindo para o restauro de edifícios históricos e para a realização de atividades
            culturais gratuitas.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Os seis impactos ───────── */
function Impactos() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      reveal(q(".imp__head .kicker"), { y: 16 * k });
      revealWords(q(".imp__head .t-sub")[0], { k, stagger: 0.03 });
      reveal(q(".imp__list li"), { y: 18 * k, start: "top 92%", duration: 0.7 });
    });
  }, { scope: root });

  return (
    <section className="imp" ref={root} data-theme="dark" aria-labelledby="impactos-titulo">
      <div className="imp__grid">
        <div className="imp__head">
          <Kicker n="05" label="Impactos do programa" />
          <h2 id="impactos-titulo" className="t-sub"><Words text="Causas que dialogam com as agendas de responsabilidade social, ESG e investimento cultural." /></h2>
        </div>
        <ol className="imp__list">
          {IMPACTS.map((t, i) => (
            <li key={t}><span className="imp__n">{String(i + 1).padStart(2, "0")}</span>{t}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function ImpactSection() {
  return (
    <div id="impacto">
      <Convite />
      <Impactos />
    </div>
  );
}
