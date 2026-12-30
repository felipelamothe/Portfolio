import { PaginaProyecto } from "@/componentes/PaginaProyecto";
import { proyectos, type Clave } from "@/datos";
import { crearMetadatos, crearViewport } from "@/metadatos";

type Props = { params: Promise<{ proyecto: Clave }> };

export const dynamicParams = false; // solo existen las páginas de datos.ts
export const generateStaticParams = () => proyectos.map(({ clave }) => ({ proyecto: clave }));

export const generateMetadata = async ({ params }: Props) => crearMetadatos("en", (await params).proyecto);
export const generateViewport = async ({ params }: Props) => crearViewport((await params).proyecto);

export default async function Pagina({ params }: Props) {
  return <PaginaProyecto clave={(await params).proyecto} idioma="en" />;
}
