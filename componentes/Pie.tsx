import type { Textos } from "@/textos";

export function Pie({ t }: { t: Textos }) {
  return (
    <footer className="flex flex-wrap justify-between gap-x-8 gap-y-1 bg-bordo-hondo px-margen py-5 text-sobre-bordo">
      <p className="py-2">© {new Date().getFullYear()} Felipe Lamothe</p>
      <a href="#contenido" className="py-2 underline underline-offset-4 hover:decoration-2">
        {t.pie.arriba}
      </a>
    </footer>
  );
}
