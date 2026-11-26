import { useRef } from "react";
import { gsap, useGSAP, MQ, asset, layer, markHeroReady, onHeroReady, prefersReduced, wordsFrom } from "../lib";
import Words from "../components/Words";

const TITLE = "Três edifícios históricos ganham vida.";

/**
 * 01 — Abertura. Entrada sincronizada com a foto principal decodificada (sem delay fixo);
 * depois, uma timeline controlada pelo scroll: a fábrica se aproxima e o título sai,
 * e a cena do patrimônio entra direto.
 */
export default function HeroSection() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const img = q(".hero__fabrica img")[0];
    const k = prefersReduced() ? 0 : 1;

    // Estado inicial da entrada (aplicado antes da primeira pintura pelo useGSAP / layout effect).
    gsap.set(q(".hero__title .w__i"), wordsFrom(k));
    gsap.set(q(".hero__meta"), { opacity: 0, y: 24 * k });

    onHeroReady(() => {
      const words = q(".hero__title .w__i");
      // Página aberta já rolada (recarregar, voltar): sem entrada, estado final direto.
      if (window.scrollY > 4) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        gsap.set(q(".hero__meta"), { opacity: 1, y: 0 });
        return;
      }
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(words, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.07 })
        .to(q(".hero__meta"), { opacity: 1, y: 0, duration: 0.9 }, "-=0.55");
    });

    // Foto principal decodificada = abertura pronta.
    const ready = () => markHeroReady();
    const decode = () => (img.decode ? img.decode().then(ready, ready) : ready());
    if (img.complete && img.naturalWidth) decode();
    else {
      img.addEventListener("load", decode, { once: true });
      img.addEventListener("error", ready, { once: true });
    }

    const mm = gsap.matchMedia();
    mm.add({ motion: MQ.motion, reduce: MQ.reduce }, (ctx) => {
      const m = ctx.conditions.motion ? 1 : 0;
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6,
          ...layer(img),
        },
      })
        // O título sai enquanto a fábrica se aproxima; em seguida o patrimônio entra direto.
        .fromTo(img, { scale: 1 }, { scale: 1 + 0.1 * m, duration: 2 }, 0)
        .fromTo(q(".hero__scroll"), { opacity: 1 }, { opacity: 0, duration: 0.4 }, 0)
        .fromTo(q(".hero__scene--1"), { opacity: 1, y: 0 }, { opacity: 0, y: -40 * m, duration: 1.4 }, 0.4);
    });
  }, { scope: root });

  return (
    <section id="inicio" className="hero" ref={root} data-theme="dark" aria-labelledby="hero-titulo">
      <div className="stage hero__stage">
        <div className="hero__layer hero__fabrica">
          <img className="cover" src={asset("fabrica-rio-1807.webp")} fetchPriority="high" decoding="async"
               width="1807" height="1016"
               srcSet={`${asset("fabrica-rio-1024.webp")} 1024w, ${asset("fabrica-rio-1440.webp")} 1440w, ${asset("fabrica-rio-1807.webp")} 1807w`}
               sizes="100vw"
               alt="Edifício da Real Fábrica de Ferro São João de Ipanema, em pedra, às margens do rio" />
        </div>
        <div className="hero__layer hero__shade" aria-hidden="true" />

        <div className="hero__scene hero__scene--1">
          <h1 id="hero-titulo" className="t-hero hero__title"><Words text={TITLE} /></h1>
          <div className="hero__meta">
            <p className="hero__sub">Floresta Nacional de Ipanema</p>
            <p className="hero__credits">
              <span>Iniciativa <b>ICMBio</b></span>
              <span>Realização em parceria <b>Instituto Cultural Quattro</b></span>
            </p>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Role</span><i />
        </div>
      </div>
    </section>
  );
}
