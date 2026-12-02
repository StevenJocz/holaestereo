import Link from "next/link";
import type { Metadata } from "next";
import { STATION } from "@/lib/site";
import { Voices } from "@/ui/home/Voices";
import "@/ui/home/home.css";
import "@/ui/pages/pages.css";

export const metadata: Metadata = { title: "Quiénes somos | Hola Estéreo", description: "Conoce Hola Estéreo, desde Santa Fe de Antioquia." };
export default function QuienesSomos() {
  return <div className="station-page"><header className="station-page__hero station-page__hero--red"><p>DESDE SANTA FE DE ANTIOQUIA</p><h1>Somos<br />Hola Estéreo<span>.</span></h1><p>Una emisora alegre y popular, cerca de su gente.</p></header><section className="station-page__body"><div><p className="station-page__eyebrow">NUESTRA EMISORA</p><h2>La voz de<br />nuestra región<span>.</span></h2></div><div className="station-page__copy"><p>Hola Estéreo transmite desde {STATION.city}, Colombia. Música, noticias y entretenimiento se encuentran en nuestra señal {STATION.frequency}.</p><Link className="station-page__link" href="/galerias">Conoce nuestros momentos ↗</Link></div></section><div className="station-page__voices"><Voices /></div></div>;
}
