import { SplitReveal } from "../SplitReveal";

/** Frases de la emisora, una por línea, como las frases gigantes de la referencia. */
const LINES = ["Alegre y", "popular.", "106.7 FM.", "En vivo.", "Santa Fe", "de Antioquia."];

/**
 * Bloque de frases gigantes en negro sobre blanco; cada línea entra letra por
 * letra al aparecer en pantalla.
 */
export function WordsHighlight() {
  return (
    <section className="words" aria-label="Alegre y popular, 106.7 FM en vivo desde Santa Fe de Antioquia">
      <div className="wrapper">
        {LINES.map((line) => (
          <SplitReveal key={line} text={line} as="p" fit className="words__line title-2xl" />
        ))}
      </div>
    </section>
  );
}
