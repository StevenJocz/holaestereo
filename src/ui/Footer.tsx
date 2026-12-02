import Link from "next/link";
import { NAV_ALL, STATION } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer footer-modern">
      <div className="footer-modern__inner">
        <div className="footer-modern__top">
          <div className="footer-modern__brand">
            <div className="footer-modern__logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-hd.png" alt="Hola Estéreo" />
            </div>
            <p className="footer-modern__tagline">Alegre<br />y popular<span>.</span></p>
            <p className="footer-modern__place">{STATION.frequency} · {STATION.city}, Colombia</p>
          </div>
          <nav className="footer-modern__nav" aria-label="Navegación del pie">
            <div>
              <p className="footer-modern__label">Explora</p>
              <ul>{NAV_ALL.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
            </div>
            <div>
              <p className="footer-modern__label">La emisora</p>
              <ul><li><Link href="/contacto">Pauta con nosotros</Link></li><li><Link href="/politica-de-privacidad">Privacidad</Link></li></ul>
            </div>
          </nav>
          <div className="footer-modern__contact">
            <p className="footer-modern__label">Hablemos</p>
            <p className="footer-modern__contact-title">Estamos cerca<br />de ti<span>.</span></p>
            <a href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <strong>{STATION.whatsapp}</strong><span aria-hidden="true">↗</span></a>
            <a href={`mailto:${STATION.email}`}>Correo comercial <strong>{STATION.email}</strong><span aria-hidden="true">↗</span></a>
            <p className="footer-modern__address">{STATION.address}<br />{STATION.city}, Antioquia</p>
          </div>
        </div>
        <div className="footer-modern__bottom">
          <span>© {year} {STATION.name}</span>
          <span>{STATION.slogan} · {STATION.frequency}</span>
          <span>Desarrollado por Steven Jocz</span>
          <Link href="/politica-de-privacidad">Política de privacidad</Link>
        </div>
      </div>
      <div className="player-spacer" aria-hidden="true" />
    </footer>
  );
}
