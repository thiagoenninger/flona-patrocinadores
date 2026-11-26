import { useRef } from "react";
import { gsap, useGSAP, reveal, revealWords, ALL } from "../lib";
import Kicker from "../components/Kicker";
import Words from "../components/Words";

/* ───────── Ponte — PRESERVAR ───────── */
function Ponte() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      // O palco começa na mesma areia do território (sem faixa preta). Ao fixar, o verde sobe e
      // PRESERVAR se firma; a palavra não some — sobe junto com o palco enquanto o programa entra logo atrás.
      gsap.timeline({
        defaults: { ease: "none" },
        // começa quando a seção entra na tela: o verde sobe logo abaixo do território e cobre a tela
        // exatamente quando o palco fixa (1,25 de 2 unidades = os primeiros 100vh dos 160vh)
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
      })
        .fromTo(q(".tr__green"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25 }, 0)
        .fromTo(q(".tr__word"), { opacity: 0, y: 60 * k }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.15)
        .fromTo(q(".tr__sub"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.45)
        .to({}, { duration: 0.25 });
    });
  }, { scope: root });

  return (
    <section className="tr" ref={root} data-theme="dark" aria-hidden="true">
      <div className="stage tr__stage">
        <div className="tr__green" />
        <div className="tr__content">
          <p className="tr__word t-hero">Preservar</p>
          <p className="tr__sub kicker">03 — O programa</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── O programa e seus três eixos ───────── */
const AXES = [
  { n: "01", t: "Preservação do patrimônio", d: "Restaurar três edifícios históricos da Floresta Nacional de Ipanema." },
  { n: "02", t: "Acesso à cultura", d: "Programação gratuita que aproxima escolas, visitantes e comunidades." },
  { n: "03", t: "Memória e natureza", d: "Valorizar a memória industrial e o patrimônio natural de Ipanema." },
];

function Programa() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      revealWords(q(".partida__head .t-chapter")[0], { k, start: "top 80%" });
      reveal(q(".partida__head > :not(.t-chapter)"), { y: 24 * k, start: "top 85%" });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q(".steps")[0], start: "top 70%", end: "bottom 55%", scrub: 0.5 },
      });
      tl.fromTo(q(".steps__fill"), { scaleY: 0 }, { scaleY: 1, duration: 3 }, 0);
      q(".step").forEach((s, i) => {
        tl.fromTo(s, { opacity: 0.12, x: -14 * k }, { opacity: 1, x: 0, duration: 0.7, ease: "power1.out" }, i * 1.1);
      });
    });
  }, { scope: root });

  return (
    <section className="partida" ref={root} data-theme="dark" id="programa" aria-labelledby="programa-titulo">
      <div className="partida__grid">
        <div className="partida__head">
          <Kicker n="03" label="O programa VIVA FLONA IPANEMA" />
          <h2 id="programa-titulo" className="t-chapter"><Words text="Preservar a história. Transformar o futuro." /></h2>
          <p className="body-text">
            Restaurar três edifícios históricos e dar a cada um uma vocação própria.
          </p>
          <p className="body-text body-text--soft">
            Com programação gratuita, os três espaços vão aproximar escolas, visitantes e a comunidade da memória
            industrial e do patrimônio natural de Ipanema.
          </p>
        </div>
        <div className="steps">
          <div className="steps__line" aria-hidden="true"><i className="steps__fill" /></div>
          <ol className="steps__list">
            {AXES.map((s) => (
              <li className="step" key={s.n}>
                <span className="step__n">{s.n}</span>
                <h3 className="t-sub step__t">{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function ProgramSection() {
  return (
    <div id="capitulo-programa">
      <Ponte />
      <Programa />
    </div>
  );
}
