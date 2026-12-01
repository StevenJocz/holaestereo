import { STATION } from "@/lib/site";
import { CtaBadge } from "../CtaBadge";
import { Marquee } from "../Marquee";
import { SplitReveal } from "../SplitReveal";
import { Typewriter } from "../Typewriter";

/**
 * Bloque de pauta con la forma del "Book / Preorder" de la referencia: panel
 * negro con el título, dos notas giradas en máquina de escribir (WhatsApp y
 * correo), una tarjeta azul con los datos de contacto, la palabra gigante a
 * los lados y dos marquesinas al pie.
 */
export function ContactCta() {
  const mail = `mailto:${STATION.email}`;

  return (
    <section className="contact-cta">
      <div className="contact-cta__hero">
        <div className="contact-cta__bg bg-black" />
        <p className="contact-cta__word title-2xl" aria-hidden="true">
          <span>Pau</span>
          <span>ta</span>
        </p>

        <div className="contact-cta__header">
          <SplitReveal
            text="¿Quieres pautar con nosotros?"
            as="h2"
            fit
            className="contact-cta__title title-lg"
          />
        </div>

        <a className="contact-cta__quote contact-cta__quote--1" href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Typewriter text={`“Escríbenos por WhatsApp: ${STATION.whatsapp}”`} />
        </a>
        <a className="contact-cta__quote contact-cta__quote--2" href={mail}>
          <Typewriter text={`“${STATION.email}”`} delay={0.3} />
        </a>

        <div className="contact-cta__media">
          <div className="contact-cta__card bg-blue">
            <p className="contact-cta__card-label">Pauta · {STATION.frequency}</p>
            <a className="contact-cta__card-phone" href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {STATION.whatsapp}
            </a>
            <a className="contact-cta__card-mail" href={mail}>
              {STATION.email}
            </a>
            <p className="contact-cta__card-label">
              {STATION.city} · {STATION.slogan}
            </p>
          </div>
          <CtaBadge href={STATION.whatsappUrl} label="Escríbenos" className="contact-cta__cta" />
        </div>
      </div>

      <div className="contact-cta__marquees">
        <Marquee items={["Pauta con nosotros"]} />
        <Marquee items={[STATION.slogan]} reverse className="marquee--blue" speed={97} />
      </div>
    </section>
  );
}
