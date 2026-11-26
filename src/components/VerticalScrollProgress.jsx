import { useRef, useState } from "react";
import { ScrollTrigger, useGSAP, goToClosing, scrollToY } from "../lib";

// Sete capítulos da narrativa. `id` é o elemento-alvo; o convite final vai direto ao estado revelado.
export const CHAPTERS = [
  { id: "inicio", n: "01", label: "Abertura" },
  { id: "patrimonio", n: "02", label: "Um patrimônio brasileiro" },
  { id: "capitulo-programa", n: "03", label: "O programa" },
  { id: "projetos", n: "04", label: "Três projetos" },
  { id: "impacto", n: "05", label: "O impacto do patrocínio" },
  { id: "instituicoes", n: "06", label: "Estrutura institucional" },
  { id: "patrocinio", n: "07", label: "Seja um patrocinador" },
];

/**
 * Indicador lateral de capítulos: navegação clicável. O capítulo atual fica em terracota e mais longo;
 * passar o mouse ou focar mostra número e nome. Um ScrollTrigger por capítulo (sem loop por quadro).
 */
export default function VerticalScrollProgress() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    CHAPTERS.forEach((c, i) => {
      const el = document.getElementById(c.id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el, start: "top 50%", end: "bottom 50%",
        onToggle: (s) => { if (s.isActive) setActive(i); },
      });
    });
  });

  const go = (e, c) => {
    e.preventDefault();
    if (c.id === "patrocinio") { goToClosing(); return; }
    const el = document.getElementById(c.id);
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY);
  };

  return (
    <nav className="vsp" ref={root} aria-label="Capítulos">
      <ol>
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} className="vsp__item" data-on={i === active} aria-current={i === active ? "step" : undefined}
               onClick={(e) => go(e, c)}>
              <span className="vsp__label"><b>{c.n}</b> {c.label}</span>
              <span className="vsp__bar" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
