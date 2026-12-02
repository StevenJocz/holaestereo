import type { Metadata } from "next";
import { STATION } from "@/lib/site";
import "@/ui/pages/pages.css";

export const metadata: Metadata = { title: "Contacto | Hola Estéreo", description: "Comunícate con Hola Estéreo en Santa Fe de Antioquia." };
export default function Contacto() {
  return <div className="station-page"><header className="station-page__hero"><p>HOLA ESTÉREO · 106.7 FM</p><h1>Hablemos<span>.</span></h1><p>Tu mensaje, tu música y tu marca tienen un espacio aquí.</p></header><section className="station-page__body"><div><p className="station-page__eyebrow">ESTAMOS CERCA DE TI</p><h2>Conectemos<span>.</span></h2></div><div className="station-page__contacts"><a href={STATION.whatsappUrl} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{STATION.whatsapp}</strong><b aria-hidden="true">↗</b></a><a href={`mailto:${STATION.email}`}><span>Correo comercial</span><strong>{STATION.email}</strong><b aria-hidden="true">↗</b></a><div><span>Visítanos</span><strong>{STATION.address}<br />{STATION.city}, Antioquia</strong></div><p>Para publicidad y oportunidades comerciales, escríbenos por WhatsApp o correo.</p></div></section></div>;
}
