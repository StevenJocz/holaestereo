import { STATION } from "@/lib/site";
import { Marquee } from "../Marquee";
import { HeroArt } from "./HeroArt";

/** Contacto comercial con los canales publicados por la emisora. */
export function ContactCta() {
  return (
    <section className="contact-cta" aria-labelledby="contact-title">
      <div className="pauta-panel">
        <div className="pauta-panel__landscape" aria-hidden="true">
          <HeroArt />
          <svg className="pauta-panel__clouds" viewBox="0 0 1000 240" focusable="false">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M95 90c5-18 27-23 39-8 9-24 42-24 52-2 20-3 33 10 30 23H95c-12-2-12-12 0-13ZM730 58c4-14 22-18 32-6 7-19 34-19 42-2 16-2 26 8 24 18h-98c-9-2-9-9 0-10Z" />
            </g>
          </svg>
        </div>
        <div className="pauta-panel__intro">
          <p className="pauta-panel__eyebrow"><span aria-hidden="true">●</span> ESPACIO COMERCIAL · {STATION.frequency}</p>
          <h2 id="contact-title">Tu marca<br /><span>también</span><br />puede sonar<span className="pauta-panel__period">.</span></h2>
          <p className="pauta-panel__description">Conversemos sobre publicidad en Hola Estéreo y las posibilidades para tu negocio.</p>
          <a className="pauta-panel__button" href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Hablemos por WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="pauta-panel__contact">
          <div className="pauta-panel__signal" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
          <p className="pauta-panel__label">Pauta con nosotros</p>
          <p className="pauta-panel__frequency">106.7 <span>FM</span></p>
          <div className="pauta-panel__details">
            <a href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{STATION.whatsapp}</strong></a>
            <a href={`mailto:${STATION.email}`}><span>Correo comercial</span><strong>{STATION.email}</strong></a>
          </div>
          <p className="pauta-panel__place">{STATION.city} · {STATION.slogan}</p>
        </div>
      </div>
      <div className="contact-cta__marquees">
        <Marquee items={["Pauta con nosotros"]} />
        <Marquee items={[STATION.slogan]} reverse className="marquee--blue" speed={97} />
      </div>
    </section>
  );
}
