"use client";

import { useSyncExternalStore } from "react";

const SISTEMA_OSCURO = "(prefers-color-scheme: dark)";

// El tema vive en el DOM (color-scheme de <html>), no en React: el script de
// Documento.tsx lo aplica antes de que React arranque. Acá solo se lee y se cambia.
function esOscuro() {
  const elegido = document.documentElement.style.colorScheme; // vacío si nunca se tocó el botón
  return elegido ? elegido === "dark" : window.matchMedia(SISTEMA_OSCURO).matches;
}

function suscribir(avisar: () => void) {
  const sistema = window.matchMedia(SISTEMA_OSCURO);
  sistema.addEventListener("change", avisar);
  window.addEventListener("cambio-de-tema", avisar);
  return () => {
    sistema.removeEventListener("change", avisar);
    window.removeEventListener("cambio-de-tema", avisar);
  };
}

function cambiarTema() {
  const nuevo = esOscuro() ? "light" : "dark";
  document.documentElement.style.colorScheme = nuevo;
  // Si el navegador bloquea el almacenamiento, el tema cambia igual pero no se recuerda.
  try {
    localStorage.setItem("tema", nuevo);
  } catch {}
  window.dispatchEvent(new Event("cambio-de-tema"));
}

export function BotonTema({ etiqueta }: { etiqueta: string }) {
  const oscuro = useSyncExternalStore(suscribir, esOscuro, () => false);

  return (
    <button
      type="button"
      aria-pressed={oscuro}
      aria-label={etiqueta}
      onClick={cambiarTema}
      className="grid size-11 place-content-center rounded-full bg-(--boton) text-(--sobre-boton) transition-opacity hover:opacity-80"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
      </svg>
    </button>
  );
}
