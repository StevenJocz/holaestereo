import { SplitReveal } from "./SplitReveal";

type SectionTitleProps = {
  text: string;
  as?: "h1" | "h2" | "p";
  /** `2xl` (30rem, títulos de sección) o `xl` (20rem). */
  size?: "2xl" | "xl";
  className?: string;
  /** Reduce la letra si una palabra no cabe (Anton es más ancha que la letra de la referencia). */
  fit?: boolean;
  delay?: number;
};

/** Título gigante de sección, centrado, que entra letra por letra. */
export function SectionTitle({ text, as = "h2", size = "2xl", className, fit = true, delay }: SectionTitleProps) {
  return (
    <SplitReveal
      text={text}
      as={as}
      fit={fit}
      delay={delay}
      className={["section-title", `title-${size}`, className].filter(Boolean).join(" ")}
    />
  );
}
