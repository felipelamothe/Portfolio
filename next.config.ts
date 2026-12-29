import type { NextConfig } from "next";

const config: NextConfig = {
  // Genera archivos estáticos en out/: no hace falta un servidor de Node.
  output: "export",
  // /en/ se guarda como en/index.html, que funciona en cualquier hosting estático.
  trailingSlash: true,
  // Hay dos <html> (uno por idioma), así que la página 404 necesita su propio archivo.
  experimental: { globalNotFound: true },
};

export default config;
