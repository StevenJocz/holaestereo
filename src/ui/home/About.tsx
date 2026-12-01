import { CtaBadge } from "../CtaBadge";
import { Marquee } from "../Marquee";
import { SplitReveal } from "../SplitReveal";
import { Typewriter } from "../Typewriter";

/**
 * Sección "About me" de la referencia sobre el rojo de la marca: marquesina,
 * una tarjeta con el logo en el centro, el título gigante en blanco encima, el
 * texto de «Quiénes somos» en máquina de escribir y un botón redondo blanco.
 */
export function About({ text }: { text: string }) {
  return (
    <section className="about">
      <div className="about__container bg-red">
        <div className="about__marquee">
          <Marquee items={["Quiénes somos"]} speed={157} />
        </div>
        <div className="about__panel">
          <div className="about__inner wrapper">
            <p className="about__quote">
              <Typewriter text={text} />
            </p>
            <div className="about__photo">
              <span className="about__logo" role="img" aria-label="Logo de Hola Estereo" />
            </div>
            <div className="about__titles">
              <SplitReveal text="Quiénes" as="h2" fit className="about__title title-2xl" />
              <SplitReveal text="somos" as="p" fit delay={0.08} className="about__title title-2xl" />
            </div>
            <CtaBadge href="/quienes-somos" label="Conócenos" variant="white" className="about__cta" />
          </div>
        </div>
      </div>
    </section>
  );
}
