import localFont from "next/font/local";
import type { ReactNode } from "react";
import { textos, type Idioma } from "@/textos";
import "./globals.css";

const archivo = localFont({
  src: "./fuentes/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--fuente-archivo",
});

// Aplica el tema guardado antes de que se dibuje la página, para que no parpadee.
const aplicarTema = `try { document.documentElement.style.colorScheme = localStorage.getItem("tema") ?? "" } catch {}`;

// <html> compartido por los dos idiomas (y por la página 404).
export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    // suppressHydrationWarning: el script de abajo cambia el estilo de <html> antes que React.
    <html lang={idioma === "es" ? "es-AR" : "en"} className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: aplicarTema }} />
      </head>
      <body className="font-sans text-base">
        <a href="#contenido" className="fixed top-2 left-2 z-50 -translate-y-[200%] bg-texto px-4 py-2 text-fondo focus:translate-y-0">
          {textos[idioma].cabecera.saltar}
        </a>
        {children}
      </body>
    </html>
  );
}
