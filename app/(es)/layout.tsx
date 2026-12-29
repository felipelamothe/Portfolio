import type { ReactNode } from "react";
import { Documento } from "@/app/Documento";
import { colorNavegador, crearMetadatos } from "@/metadatos";

export const metadata = crearMetadatos("es");
export const viewport = colorNavegador;

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="es">{children}</Documento>;
}
