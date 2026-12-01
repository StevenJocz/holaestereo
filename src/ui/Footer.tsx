import Link from "next/link";
import { NAV_ALL, STATION } from "@/lib/site";
import { FitText } from "./FitText";

const CIRCLES = [
  { label: "WhatsApp", href: STATION.whatsappUrl, external: true },
  { label: "Pauta con nosotros", href: `mailto:${STATION.email}`, external: true },
  { label: "Programación", href: "/programacion", external: false },
];

/**
 * Pie con la estructura de la referencia: bloques de enlaces y contacto, tres
 * círculos negros, fila legal y el nombre de la emisora a todo el ancho.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__wrapper wrapper">
        <div className="site-footer__top">
          <div className="site-footer__nav">
            <div className="site-footer__block">
              <p className="site-footer__block-title">Secciones</p>
              <ul className="site-footer__list">
                {NAV_ALL.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="site-footer__block">
              <p className="site-footer__block-title">La emisora</p>
              <ul className="site-footer__list">
                <li>
                  <Link href="/contacto">Pauta</Link>
                </li>
                <li>
                  <Link href="/politica-de-privacidad">Privacidad</Link>
                </li>
              </ul>
            </div>
            <div className="site-footer__block site-footer__block--contact">
              <p className="site-footer__block-title">Contacto</p>
              <ul className="site-footer__list">
                <li>
                  <a href={`mailto:${STATION.email}`}>
                    <span className="site-footer__dot" aria-hidden="true" />
                    {STATION.email}
                  </a>
                </li>
                <li>
                  <a href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <span className="site-footer__dot" aria-hidden="true" />
                    WhatsApp {STATION.whatsapp}
                  </a>
                </li>
                <li>
                  <span className="site-footer__plain">
                    <span className="site-footer__dot" aria-hidden="true" />
                    {STATION.address}, {STATION.city}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer__circles">
            {CIRCLES.map((circle) => {
              const content = (
                <span className="site-footer__circle-label">
                  <span className="site-footer__dot" aria-hidden="true" />
                  {circle.label}
                </span>
              );
              return circle.external ? (
                <a
                  key={circle.label}
                  href={circle.href}
                  className="site-footer__circle"
                  {...(circle.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {content}
                </a>
              ) : (
                <Link key={circle.label} href={circle.href} className="site-footer__circle">
                  {content}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <div className="site-footer__legal-group">
              <Link href="/politica-de-privacidad">Política de privacidad</Link>
              <span>
                {STATION.slogan} · {STATION.frequency}
              </span>
            </div>
            <div className="site-footer__legal-group">
              <span>
                © {year} {STATION.name}
              </span>
              <span>{STATION.city}</span>
            </div>
          </div>

          <div className="site-footer__wordmark">
            <FitText text={STATION.name} className="site-footer__wordmark-text" />
            <span className="site-footer__mark" aria-hidden="true">
              <span className="site-footer__mark-text">{STATION.frequency}</span>
            </span>
          </div>
        </div>
      </div>
      {/* Hueco para que la barra fija del reproductor no tape el final del pie. */}
      <div className="player-spacer" aria-hidden="true" />
    </footer>
  );
}
