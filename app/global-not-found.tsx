import type { Metadata } from "next";
import Link from "next/link";
import { Documento } from "@/app/Documento";

export const metadata: Metadata = { title: "Página no encontrada / Page not found" };

// No se sabe en qué idioma navegaba la persona, así que va en los dos.
export default function NoEncontrada() {
  return (
    <Documento idioma="es">
      <main id="contenido" className="grid min-h-svh content-center gap-10 px-margen">
        <h1 className="text-titulo">404</h1>
        <p className="text-guia">
          Esta página no existe. <Link className="font-bold underline underline-offset-4" href="/">Ir al inicio</Link>
        </p>
        <p lang="en" className="text-guia">
          This page doesn’t exist. <Link className="font-bold underline underline-offset-4" href="/en/">Go to the home page</Link>
        </p>
      </main>
    </Documento>
  );
}
