import { useRef } from "react";
import {
  gsap,
  useGSAP,
  reveal,
  revealWords,
  wordsFrom,
  layer,
  primeImages,
  ALL,
  asset,
} from "../lib";
import Kicker from "../components/Kicker";
import Words from "../components/Words";

/* ───────── Memória: a imagem recua para uma moldura e o fundo vira areia ───────── */
function Memoria() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ALL, (ctx) => {
        const { motion, small } = ctx.conditions;
        const k = motion ? 1 : 0;
        const q = gsap.utils.selector(root);
        // no celular a moldura assenta na metade de baixo, onde estão os arcos; o texto fica acima
        const final = small ? "inset(50% 6% 7% 6%)" : "inset(13% 45% 13% 7%)";
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            ...layer(q(".mem__img img")),
          },
        });
        // Sem véu: a foto do salão entra logo depois da abertura e recua para a moldura;
        // quando a moldura assenta, o título entra palavra por palavra e o texto em bloco.
        tl.fromTo(
          q(".mem__img"),
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: final, duration: 3, ease: "power2.inOut" },
          0.4,
        )
          .fromTo(
            q(".mem__img img"),
            { scale: 1 + 0.16 * k },
            { scale: 1, duration: 3 },
            0.4,
          )
          .fromTo(
            q(".stage"),
            { backgroundColor: "#202722" },
            { backgroundColor: "#EDE5D7", duration: 2.4 },
            0.8,
          )
          .fromTo(
            q(".mem__copy .kicker"),
            { opacity: 0 },
            { opacity: 1, duration: 0.6 },
            2.4,
          )
          .fromTo(
            q(".mem__copy .w__i"),
            wordsFrom(k),
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
            },
            2.6,
          )
          .fromTo(
            q(".mem__copy .body-text"),
            { opacity: 0, y: 20 * k },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
            3.4,
          )
          .to({}, { duration: 0.8 });
      });
      primeImages(root.current);
    },
    { scope: root },
  );

  return (
    <section
      className="mem"
      ref={root}
      data-theme="dark"
      data-theme-to="light"
      data-theme-at="0.5"
      aria-labelledby="patrimonio-titulo"
    >
      <div className="stage mem__stage">
        <div className="mem__img">
          <img
            className="cover"
            src={asset("casa-da-guarda/salao.webp")}
            loading="lazy"
            decoding="async"
            width="1988"
            height="1319"
            alt="Salão da Casa da Guarda, com paredes de pedra, colunas de ferro e vigas de madeira"
          />
        </div>
        <div className="mem__copy">
          <Kicker n="02" label="Um patrimônio brasileiro" />
          <h2 id="patrimonio-titulo" className="t-chapter">
            <Words text="Aqui funcionou a Real Fábrica de Ferro São João de Ipanema." />
          </h2>
          <p className="body-text">
            Um dos marcos fundadores da industrialização no Brasil.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Território: palavras de fundo, fatos e o mapa ───────── */
function Territorio() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ALL, (ctx) => {
        const k = ctx.conditions.motion ? 1 : 0;
        const q = gsap.utils.selector(root);
        const st = (trigger, start, end, scrub = true) => ({
          trigger,
          start,
          end,
          scrub,
        });
        const photo = q(".berco__photo")[0];
        // Palavras de fundo: deslocamento menor, para não competir com o texto.
        q(".berco__words span").forEach((w, i) => {
          gsap.fromTo(
            w,
            { xPercent: (i % 2 ? -6 : 4) * k },
            {
              xPercent: (i % 2 ? 3 : -5) * k,
              ease: "none",
              scrollTrigger: {
                ...st(root.current, "top bottom", "bottom top"),
                ...layer(w),
              },
            },
          );
        });
        // Mapa: máscara lateral da esquerda para a direita, acompanhando a rota Iperó → São Paulo.
        gsap.fromTo(
          q(".berco__frame"),
          {
            clipPath: k ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)",
            opacity: k ? 1 : 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            ease: "power1.inOut",
            scrollTrigger: st(photo, "top 92%", "top 55%", 0.5),
          },
        );
        revealWords(q(".berco__copy .t-chapter")[0], { k });
        reveal(q(".berco__copy > :not(.t-chapter)"), { y: 20 * k });
      });
      primeImages(root.current);
    },
    { scope: root },
  );

  return (
    <section
      className="berco"
      ref={root}
      data-theme="light"
      aria-labelledby="territorio-titulo"
    >
      <div className="berco__words" aria-hidden="true">
        <span>História</span>
        <span>Indústria</span>
        <span>Floresta</span>
      </div>
      <div className="berco__inner">
        <div className="berco__copy">
          <Kicker n="02" label="Floresta Nacional de Ipanema" />
          <h2 id="territorio-titulo" className="t-chapter">
            <Words text="Um complexo histórico e ambiental de relevância nacional." />
          </h2>
          <p className="body-text">
            Sob a gestão do ICMBio, o local reúne patrimônio industrial,
            histórico, arqueológico e arquitetônico e áreas preservadas de Mata
            Atlântica e Cerrado.
          </p>
          <p className="body-text body-text--soft">
            Também abriga atividades de pesquisa e visitação pública.
          </p>
          <dl className="facts">
            <div>
              <dt>120 km</dt>
              <dd>da capital paulista</dd>
            </div>
            <div>
              <dt>Iperó, Araçoiaba da Serra e Capela do Alto</dt>
              <dd>São Paulo</dd>
            </div>
            <div>
              <dt>ICMBio</dt>
              <dd>gestão da Floresta Nacional</dd>
            </div>
          </dl>
        </div>
        <div className="berco__visual">
          <figure className="berco__photo">
            <div className="berco__frame">
              <img
                src={asset("mapa-localizacao-1338.webp")}
                loading="lazy"
                decoding="async"
                width="1338"
                height="753"
                alt="Mapa: a Floresta Nacional de Ipanema fica em Iperó, Araçoiaba da Serra e Capela do Alto, a oeste de Sorocaba, ligada à capital paulista por rodovia"
              />
            </div>
            <figcaption className="caption">
              Em Iperó, Araçoiaba da Serra e Capela do Alto (SP), a cerca de 120
              km da capital paulista
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function HeritageSection() {
  return (
    <div id="patrimonio">
      <Memoria />
      <Territorio />
    </div>
  );
}
