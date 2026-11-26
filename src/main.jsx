import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./styles/global.css";
import "./styles/scenes.css";
import "./styles/projects.css";
import App from "./App.jsx";

// Render síncrono: o conteúdo completo existe antes do evento "load". Assim o navegador encontra a
// página com a altura final quando restaura a posição (recarregar/voltar) — com o render assíncrono
// do React 18 a página às vezes ainda estava vazia e a restauração nativa falhava.
const root = createRoot(document.getElementById("root"));
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
