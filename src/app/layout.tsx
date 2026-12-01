import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hola Estereo 106.7 FM",
  description: "Alegre y Popular · 106.7 FM",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
