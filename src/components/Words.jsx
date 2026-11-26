// Divide um texto em palavras para entradas progressivas, sem plugin.
// Leitores de tela recebem o texto inteiro (sr-only); as palavras visuais ficam aria-hidden.
export default function Words({ text }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="words" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="w"><span className="w__i">{w}</span></span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
