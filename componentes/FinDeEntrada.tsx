"use client";

import { useEffect } from "react";

// Va en las páginas de proyecto: borra la marca que pone Documento.tsx. Si quedara,
// el nombre de la portada se dibujaría otra vez al volver al inicio.
export function FinDeEntrada() {
  useEffect(() => {
    delete document.documentElement.dataset.entrada;
  }, []);

  return null;
}
