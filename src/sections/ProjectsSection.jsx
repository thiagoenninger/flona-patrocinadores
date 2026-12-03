import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, reveal, revealWords, wordsFrom, layer, primeImages, scrollToY, asset } from "../lib";
import Kicker from "../components/Kicker";
import Tabs from "../components/Tabs";
import Words from "../components/Words";
import { formatBRL, projects, srcSet } from "../data/content";

// Narrativa guiada pelo scroll só no desktop com movimento; no celular e em movimento reduzido, lista empilhada.
const STORY = "(min-width: 1100px) and (prefers-reduced-motion: no-preference)";
const SEG = 1;          // unidades de timeline por espaço
const REVEAL = 0.4;     // fração do segmento usada na entrada de cada espaço

export default function ProjectsSection({ onInterest }) {
  const root = useRef(null);
  const [active, setActive] = useState(projects[0].id);
  const activeRef = useRef(active);
  const story = useRef(null); // ScrollTrigger da narrativa (quando ativa)

  const setActiveOnce = (id) => {
    if (activeRef.current === id) return;
    activeRef.current = id;
    setActive(id);
  };

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    primeImages(root.current);

    // Ponte institucional → comercial: o verde do programa escurece para o grafite do quadro comercial.
    const mmAll = gsap.matchMedia();
    mmAll.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      gsap.fromTo(root.current, { backgroundColor: "#18352B" }, {
        backgroundColor: "#202722", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: true },
      });
      revealWords(q(".sp__head .t-chapter")[0], { k });
      reveal(q(".sp__head > :not(.t-chapter)"), { y: 20 * k });
      reveal(q(".sp__fiscal > *"), { y: 20 * k });
    });

    const mm = gsap.matchMedia();
    // ── Desktop: palco fixo, um espaço por segmento ──
    mm.add(STORY, () => {
      const items = q(".sp__item");
      // A classe ativa o layout do palco só com JS (sem JS, a lista empilhada continua legível).
      document.documentElement.classList.add("sp-story");
      gsap.set(items.slice(1), { autoAlpha: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          // começa a revelar o primeiro espaço enquanto o quadro entra na tela
          trigger: q(".sp__track")[0], start: "top 70%", end: "bottom bottom", scrub: 0.6,
          ...layer(q(".sp__fig img")),
          onUpdate: (self) => {
            const i = Math.min(items.length - 1, Math.floor(self.progress * items.length + 0.02));
            setActiveOnce(projects[i].id);
          },
        },
      });
      story.current = tl.scrollTrigger;
      items.forEach((item, i) => {
        const at = i * SEG;
        const fig = item.querySelector(".sp__fig");
        const img = item.querySelector(".sp__fig img");
        const words = item.querySelectorAll(".w__i");
        const blocks = item.querySelectorAll(".sp__reveal");
        if (i > 0) {
          // o espaço anterior sai: texto sobe e some; a foto nova cobre a anterior pela lateral
          const prev = items[i - 1];
          tl.to(prev.querySelectorAll(".sp__id > *"), { opacity: 0, y: -24, duration: 0.18, stagger: 0.02 }, at - 0.02)
            .set(prev, { autoAlpha: 0 }, at + 0.3);
        }
        tl.set(item, { autoAlpha: 1, zIndex: i + 1 }, at)
          .fromTo(fig, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: REVEAL, ease: "power2.inOut" }, at)
          .fromTo(img, { scale: 1.12, xPercent: 4 }, { scale: 1, xPercent: 0, duration: SEG }, at)
          .fromTo(words, wordsFrom(1), { yPercent: 0, opacity: 1, duration: 0.22, stagger: 0.03, ease: "power3.out" }, at + 0.12)
          .fromTo(blocks, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.05, ease: "power2.out" }, at + 0.24);
      });
      tl.to({}, { duration: 0.15 }); // breve permanência no último espaço antes de liberar o palco
      return () => { story.current = null; document.documentElement.classList.remove("sp-story"); };
    });

    // ── Celular / movimento reduzido: lista empilhada, entradas simples e aba ativa pelo scroll ──
    mm.add(`not all and ${STORY}`, () => {
      const k = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
      q(".sp__item").forEach((item, i) => {
        gsap.set(item, { clearProps: "all" });
        revealWords(item.querySelector(".sp__name"), { k });
        reveal(item.querySelectorAll(".sp__reveal"), { y: 18 * k });
        ScrollTrigger.create({
          trigger: item, start: "top 60%", end: "bottom 60%",
          onToggle: (s) => { if (s.isActive) setActiveOnce(projects[i].id); },
        });
      });
    });
  }, { scope: root });

  // Aba clicada: rola até o espaço (no palco, até o ponto em que ele está revelado).
  const goTo = (id) => {
    const i = projects.findIndex((p) => p.id === id);
    const st = story.current;
    if (st) {
      // nunca para antes de o palco fixar (topo do trilho sob o cabeçalho e as abas)
      const track = root.current.querySelector(".sp__track");
      const stage = root.current.querySelector(".sp__stage");
      const pinY = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
      const y = st.start + (st.end - st.start) * ((i * SEG + REVEAL + 0.05) / (projects.length * SEG + 0.15));
      scrollToY(Math.max(y, pinY + 2));
    } else {
      const el = document.getElementById(`projeto-${id}`);
      const offset = (document.querySelector(".header")?.offsetHeight || 0) + 12;
      if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - offset);
    }
    setActiveOnce(id);
  };

  return (
    <section className="sp" ref={root} data-theme="dark" id="projetos" aria-labelledby="projetos-titulo">
      <header className="sp__head">
        <Kicker n="04" label="Três projetos para patrocinar" />
        <h2 id="projetos-titulo" className="t-chapter"><Words text="Escolha o projeto." /></h2>
        <p className="body-text">
          Três edifícios, três vocações. Cada projeto é independente e pode receber patrocínio pela Lei Rouanet ou aporte direto de recursos.
        </p>
      </header>

      <div className="sp__board">
        <nav className="sp__selector" aria-label="Projetos para patrocinar">
          <Tabs
            items={projects.map((x) => ({ id: x.id, label: x.name, controls: `projeto-${x.id}` }))}
            value={active} onChange={goTo} label="Projetos para patrocinar" className="sp__tiers" idPrefix="projeto"
            renderLabel={(it, i) => (<><i>{String(i + 1).padStart(2, "0")}</i>{it.label}</>)}
          />
        </nav>

        <div className="sp__track">
          <div className="sp__stage">
            {projects.map((p, i) => (
              <article
                key={p.id} id={`projeto-${p.id}`} className="sp__item" role="tabpanel"
                aria-labelledby={`projeto-tab-${p.id}`} data-index={i}
              >
                <div className="sp__id">
                  <p className="kicker sp__reveal">{p.vocation}</p>
                  <h3 className="sp__name t-hero"><Words text={p.name} /></h3>
                  <p className="sp__desc sp__reveal">{p.description}</p>
                  <dl className="sp__list sp__reveal">
                    <div><dt className="sp__label">PRONAC</dt><dd className="sp__value tnum">{p.pronac}</dd></div>
                    <div><dt className="sp__label">Investimento total previsto</dt><dd className="sp__value sp__value--num tnum">{formatBRL(p.investment)}</dd></div>
                    <div><dt className="sp__label">Mecanismo</dt><dd className="sp__value">Lei Rouanet ou Aporte Direto de Recursos</dd></div>
                  </dl>
                  <button type="button" className="btn btn--solid sp__interest sp__reveal" onClick={() => onInterest(p.id)}>
                    Tenho interesse neste projeto<span className="sr-only">: {p.name}</span>
                  </button>
                </div>
                <figure className="sp__fig">
                  <img src={asset(`${p.image.name}-${p.image.widths.at(-1)}.webp`)} srcSet={srcSet(p.image)}
                       sizes="(min-width: 1100px) 50vw, 100vw" width={p.image.width} height={p.image.height}
                       loading="lazy" decoding="async" alt={p.alt} />
                  {p.conceptual && <figcaption>Imagem conceitual</figcaption>}
                </figure>
              </article>
            ))}
          </div>
        </div>

        <div className="sp__fiscal">
          <div>
            <p className="kicker">04 — Em todos os projetos</p>
            <h3 className="t-sub">Incentivo fiscal da Lei Rouanet.</h3>
          </div>
          <div>
            <p className="sp__fiscal-text">Restauro e programação cultural, com incentivo fiscal da Lei Rouanet, do Ministério da Cultura.</p>
            <p className="sp__fiscal-note">
              Os valores indicados correspondem ao investimento total previsto de cada projeto, não a uma cota individual
              de patrocínio. Cotas e contrapartidas são apresentadas na proposta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
