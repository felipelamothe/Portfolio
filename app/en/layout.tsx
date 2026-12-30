import type { ReactNode } from "react";
import { Documento } from "@/app/Documento";
import { crearMetadatos, crearViewport } from "@/metadatos";

export const metadata = crearMetadatos("en");
export const viewport = crearViewport();

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
