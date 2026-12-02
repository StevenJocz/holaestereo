import Link from "next/link";
import type { Metadata } from "next";
import { STATION } from "@/lib/site";
import "@/ui/pages/pages.css";

export const metadata: Metadata = { title: "Programación | Hola Estéreo", description: "La programación de Hola Estéreo 106.7 FM." };
export default function Programacion() {
  return <div className="station-page"><header className="station-page__hero"><p>HOLA ESTÉREO · 106.7 FM</p><h1>Siempre<br />contigo<span>.</span></h1><p>Música, actualidad y compañía desde Santa Fe de Antioquia.</p></header><section className="station-page__body"><div><p className="station-page__eyebrow">EN NUESTRA FRECUENCIA</p><h2>Programación<span>.</span></h2></div><div className="station-page__copy"><p>La programación y los horarios aún no están publicados. Mientras tanto, escucha nuestra señal en vivo desde el reproductor de la página.</p><Link className="station-page__link" href="/contacto">Habla con la emisora ↗</Link><p className="station-page__note">{STATION.frequency} · {STATION.slogan}</p></div></section></div>;
}
