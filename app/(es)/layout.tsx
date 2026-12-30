import type { ReactNode } from "react";
import { Documento } from "@/app/Documento";
import { crearMetadatos, crearViewport } from "@/metadatos";

export const metadata = crearMetadatos("es");
export const viewport = crearViewport();

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="es">{children}</Documento>;
}
