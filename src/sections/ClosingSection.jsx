import { useRef } from "react";
import { gsap, useGSAP, ALL, asset, goToClosing, layer, primeImages } from "../lib";
import { contact, mailtoUrl, whatsappUrl } from "../data/content";

/* ───────── Convite final ───────── */
// O projeto escolhido em "Tenho interesse" continua personalizando a mensagem do WhatsApp e o e-mail.
export default function ClosingSection({ selected }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0;
      const q = gsap.utils.selector(root);
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom bottom", scrub: 0.6, ...layer(q(".fim__photo img")) },
      })
        // a foto entra por uma máscara lateral sobre o verde e assenta; o título sobe linha a linha
        .fromTo(q(".fim__photo"), { clipPath: k ? "inset(0% 0% 0% 100%)" : "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power2.inOut" }, 0)
        .fromTo(q(".fim__wash"), { opacity: 0.86 }, { opacity: 0.74, duration: 2.4 }, 0)
        .fromTo(q(".fim__photo img"), { scale: 1 + 0.1 * k, xPercent: 3 * k }, { scale: 1, xPercent: 0, duration: 5 }, 0)
        .fromTo(q(".fim__line span"), { yPercent: 115 * k, opacity: k ? 1 : 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.5, ease: "power3.out" }, 0.2)
        .fromTo(q(".fim__text"), { opacity: 0, y: 24 * k }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 1.6)
        .fromTo(q(".fim__cta"), { opacity: 0, y: 18 * k }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 2.2)
        .to({}, { duration: 1 });
    });
    primeImages(root.current);
    // Se o foco entrar no convite antes da revelação terminar, leva a cena ao estado final.
    const onFocus = () => {
      const cta = root.current.querySelector(".fim__cta");
      if (Number(getComputedStyle(cta).opacity) < 0.95) goToClosing();
    };
    root.current.addEventListener("focusin", onFocus);
    return () => root.current?.removeEventListener("focusin", onFocus);
  }, { scope: root });

  return (
    <section className="fim" ref={root} data-theme="dark" id="patrocinio" aria-labelledby="patrocinio-titulo">
      <div className="stage fim__stage">
        <div className="fim__photo">
          <img className="cover" src={asset("edificio-represa-1217.webp")} loading="lazy" decoding="async" width="1217" height="1807" alt="" />
        </div>
        <div className="fim__wash" aria-hidden="true" />
        <div className="fim__content">
          <h2 id="patrocinio-titulo" className="t-hero fim__title" tabIndex={-1} aria-label="Apoie o Viva Flona Ipanema">
            <span className="fim__line" aria-hidden="true"><span>Apoie o <b>Viva Flona Ipanema</b></span></span>
          </h2>
          <div className="fim__text">
            <p className="fim__kick">Pessoas físicas e empresas podem contribuir para o restauro dos edifícios históricos e para a realização de atividades culturais gratuitas.</p>
            <p>Entre em contato para conhecer os projetos e as formas de apoio, pela Lei Rouanet ou com aporte direto de recursos.</p>
          </div>

          <div className="fim__cta">
            <div className="fim__actions">
              <a className="btn btn--solid" href={whatsappUrl(selected)} target="_blank" rel="noopener noreferrer">
                Entrar em contato por WhatsApp<span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a className="btn btn--ghost" href={mailtoUrl(selected)}>Entrar em contato por e-mail</a>
            </div>

            <address className="fim__contact">
              <p><b>{contact.name}</b> · {contact.organization}</p>
              <p>WhatsApp <a href={whatsappUrl(selected)} target="_blank" rel="noopener noreferrer">{contact.whatsappDisplay}</a></p>
              <p>E-mail <a href={mailtoUrl(selected)}>{contact.email}</a></p>
              <p>
                <a className="fim__social" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <img src={asset("icon-instagram.svg")} width="18" height="18" alt="Instagram" />
                  {contact.instagramHandle}<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
