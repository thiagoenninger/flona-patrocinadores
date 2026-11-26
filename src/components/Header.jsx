import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, asset, goToClosing, onHeroReady } from "../lib";

export default function Header() {
  const root = useRef(null);

  useGSAP(() => {
    // Entra junto com a abertura, quando a foto principal está pronta (sem delay fixo).
    // Se a página já abriu rolada (recarregar/voltar), aparece direto no estado final.
    gsap.set(root.current, { opacity: 0, y: -12 });
    onHeroReady(() => {
      if (window.scrollY > 4) gsap.set(root.current, { opacity: 1, y: 0 });
      else gsap.to(root.current, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" });
    });

    // Tom do cabeçalho (claro/escuro) conforme o fundo da cena sob ele; o indicador de scroll usa o mesmo tom.
    const setTheme = (t) => {
      if (root.current) root.current.dataset.tone = t;
      document.documentElement.dataset.tone = t;
    };
    document.querySelectorAll("[data-theme]").forEach((el) => {
      const base = el.dataset.theme;
      const to = el.dataset.themeTo;
      const at = parseFloat(el.dataset.themeAt || "0.5");
      const pick = (p) => (to && p > at ? to : base);
      ScrollTrigger.create({
        trigger: el, start: "top 40px", end: "bottom 40px",
        onToggle: (s) => { if (s.isActive) setTheme(pick(s.progress)); },
        onUpdate: (s) => { if (to) setTheme(pick(s.progress)); },
      });
    });

    const hero = document.getElementById("inicio");
    // Transparente durante a abertura; ganha fundo quando ela termina (gatilho único, sem ticker).
    if (hero) {
      ScrollTrigger.create({
        trigger: hero, start: "bottom bottom", end: "max",
        onToggle: (st) => { if (root.current) root.current.dataset.top = st.isActive ? "false" : "true"; },
      });
    }
  }, { scope: root });

  const toTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <header className="header" ref={root} data-tone="dark" data-top="true">
      <a className="header__brand" href="#inicio" onClick={toTop} aria-label="VIVA FLONA IPANEMA, voltar ao início">
        <img src={asset("logo-viva-flona.webp")} alt="" width="640" height="466" decoding="async" />
      </a>
      <a className="btn btn--solid header__cta" href="#patrocinio" onClick={(e) => { e.preventDefault(); goToClosing(); }}>
        Seja um patrocinador
      </a>
    </header>
  );
}
