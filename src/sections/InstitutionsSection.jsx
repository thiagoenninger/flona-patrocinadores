import { useRef } from "react";
import { gsap, useGSAP, reveal, revealWords, ALL, asset } from "../lib";
import Kicker from "../components/Kicker";
import Words from "../components/Words";

const CHAIN = [
  { n: "01", role: "Iniciativa", logo: { f: "logo-icmbio-vertical-branco.webp", w: 427, h: 500, tall: true, alt: "ICMBio, Instituto Chico Mendes, MMA" },
    text: <>O ICMBio, que faz a gestão da Floresta Nacional de Ipanema, selecionou o Instituto Cultural Quattro <b>por meio do Acordo de Cooperação 68/2026</b>.</> },
  { n: "02", role: "Realização e proponente", logo: { f: "logo-quattro-branco.webp", w: 505, h: 197, alt: "Instituto Cultural Quattro" },
    text: <>Por meio de um <b>Acordo de Cooperação Técnica</b>, o Instituto Cultural Quattro desenvolve os projetos e, como proponente, estrutura as ações, capta recursos e conduz a execução.</> },
  { n: "03", role: "Incentivo fiscal", logo: { f: "logo-lei-rouanet-branco.webp", w: 571, h: 158, alt: "Lei Rouanet" },
    text: <>Os três projetos utilizam o incentivo fiscal da <b>Lei Rouanet</b>, do Ministério da Cultura.</> },
];

export default function InstitutionsSection() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      revealWords(q(".inst__head .t-chapter")[0], { k });
      reveal(q(".inst__head > :not(.t-chapter)"), { y: 20 * k });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q(".steps")[0], start: "top 70%", end: "bottom 60%", scrub: 0.5 },
      });
      tl.fromTo(q(".steps__fill"), { scaleY: 0 }, { scaleY: 1, duration: 3 }, 0);
      q(".step").forEach((s, i) => {
        tl.fromTo(s, { opacity: 0.12, x: -14 * k }, { opacity: 1, x: 0, duration: 0.7, ease: "power1.out" }, i * 1.1);
      });
      reveal(q(".inst__gov"), { y: 20 * k, start: "top 95%" });
    });
  }, { scope: root });

  return (
    <section className="inst" ref={root} data-theme="dark" id="instituicoes" aria-labelledby="instituicoes-titulo">
      <div className="partida__grid">
        <div className="inst__head partida__head">
          <Kicker n="06" label="Estrutura institucional" />
          <h2 id="instituicoes-titulo" className="t-chapter"><Words text="Quem conduz o programa." /></h2>
          <p className="body-text">E por qual mecanismo os projetos são viabilizados.</p>
        </div>
        <div className="steps">
          <div className="steps__line" aria-hidden="true"><i className="steps__fill" /></div>
          <ol className="steps__list">
            {CHAIN.map((s) => (
              <li className="step" key={s.n}>
                <span className="step__n">{s.n}</span>
                <h3 className="t-sub step__t">{s.role}</h3>
                <img className={s.logo.tall ? "step__logo step__logo--tall" : "step__logo"} src={asset(s.logo.f)} width={s.logo.w} height={s.logo.h} alt={s.logo.alt} loading="lazy" decoding="async" />
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="inst__gov">
        <img src={asset("logo-minc-governo-branco.webp")} width="640" height="152" alt="Ministério da Cultura, Governo do Brasil" loading="lazy" decoding="async" />
        <p className="caption">As instituições apresentadas são responsáveis pelo programa e pelo mecanismo de incentivo. Elas não são empresas patrocinadoras.</p>
      </div>
    </section>
  );
}
