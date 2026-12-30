import localFont from "next/font/local";
import type { ReactNode } from "react";
import { textos, type Idioma } from "@/textos";
import "./globals.css";

const schibsted = localFont({
  src: "./fuentes/schibsted-grotesk.woff2",
  weight: "400 900",
  variable: "--fuente-schibsted",
});

// Aplica el tema guardado antes de que se dibuje la página, para que no parpadee.
const aplicarTema = `try { document.documentElement.style.colorScheme = localStorage.getItem("tema") ?? "" } catch {}`;

// <html> compartido por los dos idiomas (y por la página 404).
export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    // suppressHydrationWarning: el script de abajo cambia el estilo de <html> antes que React.
    <html lang={idioma === "es" ? "es-AR" : "en"} className={schibsted.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: aplicarTema }} />
      </head>
      <body className="font-sans text-base">
        <a href="#contenido" className="fixed top-2 left-2 z-50 -translate-y-[200%] bg-white px-4 py-2 text-noche focus:translate-y-0">
          {textos[idioma].cabecera.saltar}
        </a>
        {children}
      </body>
    </html>
  );
}
