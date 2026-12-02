import type { Metadata } from "next";
import { Anton, Special_Elite } from "next/font/google";
import { AnnouncementBar } from "@/ui/AnnouncementBar";
import { Cursor } from "@/ui/Cursor";
import { Footer } from "@/ui/Footer";
import { Header } from "@/ui/Header";
import { PlayerBar } from "@/ui/player/PlayerBar";
import { PlayerProvider } from "@/ui/player/PlayerProvider";
import { SmoothScroll } from "@/ui/SmoothScroll";
import "./globals.css";
import "@/ui/ui.css";
import "@/ui/player/player.css";

// Anton sustituye a Druk Condensed (de pago) en los titulares.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hola Estereo 106.7 FM",
  description: "Alegre y Popular · 106.7 FM",
};

// Marca el documento como "con JS" antes de pintar, para ocultar las letras que se van a revelar.
const markJs = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${anton.variable} ${specialElite.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body>
        {/* El reproductor vive en el layout raíz, fuera de {children}: al navegar no se desmonta y el audio sigue. */}
        <PlayerProvider streamUrl={process.env.STREAM_URL || "/api/radio/stream"}>
          <SmoothScroll>
            <AnnouncementBar />
            <Header />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
          <PlayerBar />
        </PlayerProvider>
        <Cursor />
      </body>
    </html>
  );
}
