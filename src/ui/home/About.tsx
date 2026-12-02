import { Marquee } from "../Marquee";
import { SplitReveal } from "../SplitReveal";

/** Presentación editorial de la emisora y enlace a sus voces. */
export function About({ text }: { text: string }) {
  return (
    <section className="about">
      <div className="about__container bg-red">
        <div className="about__marquee">
          <Marquee items={["Quiénes somos"]} speed={157} />
        </div>
        <div className="about__panel">
          <div className="about__inner wrapper">
            <div className="about__titles">
              <SplitReveal text="Quiénes" as="h2" fit className="about__title title-2xl" />
              <SplitReveal text="somos" as="p" fit delay={0.08} className="about__title title-2xl" />
            </div>
            <div className="about__story">
              <span className="about__story-label">Desde Santa Fe de Antioquia</span>
              <p>{text}</p>
              <a href="#voices-title">Conoce nuestras voces <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
