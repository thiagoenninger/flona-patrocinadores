import { useEffect, useRef, useState } from "react";
import { PRELOAD, asset, goToClosing, observeLayout } from "./lib";
import Header from "./components/Header";
import VerticalScrollProgress from "./components/VerticalScrollProgress";
import HeroSection from "./sections/HeroSection";
import HeritageSection from "./sections/HeritageSection";
import ProgramSection from "./sections/ProgramSection";
import ProjectsSection from "./sections/ProjectsSection";
import ImpactSection from "./sections/ImpactSection";
import InstitutionsSection from "./sections/InstitutionsSection";
import ClosingSection from "./sections/ClosingSection";

export default function App() {
  const [selected, setSelected] = useState("");

  const main = useRef(null);

  useEffect(() => {
    // Qualquer mudança de altura do conteúdo (imagens, fontes, abas) recalcula os gatilhos.
    observeLayout(main.current);
    // Depois do load, baixa em segundo plano as fotos grandes das próximas cenas.
    const preload = () => PRELOAD.forEach((f) => { const i = new Image(); i.decoding = "async"; i.src = asset(f); });
    const onLoad = () => (window.requestIdleCallback ? window.requestIdleCallback(preload) : preload());
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // "Tenho interesse neste projeto": guarda a escolha e leva ao convite final.
  const chooseProject = (id) => {
    setSelected(id);
    goToClosing();
    document.getElementById("patrocinio-titulo")?.focus({ preventScroll: true });
  };

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <VerticalScrollProgress />
      <main id="conteudo" ref={main}>
        <HeroSection />
        <HeritageSection />
        <ProgramSection />
        <ProjectsSection onInterest={chooseProject} />
        <ImpactSection />
        <InstitutionsSection />
        <ClosingSection selected={selected} />
      </main>
    </>
  );
}
