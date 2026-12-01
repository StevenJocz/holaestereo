import { CtaBadge } from "../CtaBadge";
import { SectionTitle } from "../SectionTitle";

/**
 * Sección "Backstage" de la referencia: título gigante que monta sobre una
 * imagen a todo el ancho, con botones redondos encima. Aquí lleva a Galerías
 * y a Videos.
 */
export function Backstage({ imagePath }: { imagePath: string | null }) {
  return (
    <section className="backstage">
      <SectionTitle text="Galerías y videos" className="backstage__title" />
      <div className="backstage__media wrapper">
        <div className="backstage__frame">
          {imagePath ? (
            // Foto remota de la muestra; en la Fase 2 será una ruta local de /media.
            // eslint-disable-next-line @next/next/no-img-element
            <img className="backstage__image" src={imagePath} alt="" loading="lazy" decoding="async" />
          ) : null}
          <div className="backstage__ctas">
            <CtaBadge href="/galerias" label="Ver galerías" />
            <CtaBadge href="/videos" label="Ver videos" />
          </div>
        </div>
      </div>
    </section>
  );
}
