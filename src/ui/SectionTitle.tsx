import { SplitReveal } from "./SplitReveal";

type SectionTitleProps = {
  text: string;
  as?: "h1" | "h2";
  /** `2xl` (30rem, títulos de sección) o `xl` (20rem). */
  size?: "2xl" | "xl";
  className?: string;
};

/** Título gigante de sección, centrado, que entra letra por letra. */
export function SectionTitle({ text, as = "h2", size = "2xl", className }: SectionTitleProps) {
  return (
    <SplitReveal
      text={text}
      as={as}
      className={["section-title", `title-${size}`, className].filter(Boolean).join(" ")}
    />
  );
}
