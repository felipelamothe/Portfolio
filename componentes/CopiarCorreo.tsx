"use client";

import { useState } from "react";
import { CORREO } from "@/datos";
import type { Textos } from "@/textos";

export function CopiarCorreo({ t }: { t: Textos["contacto"] }) {
  const [mensaje, setMensaje] = useState("");

  async function copiar() {
    setMensaje(""); // para que se anuncie de nuevo si se copia otra vez
    try {
      await navigator.clipboard.writeText(CORREO);
      setMensaje(t.copiado);
    } catch {
      setMensaje(t.error);
    }
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
      <button type="button" onClick={copiar} className="boton hover:bg-sobre-bordo hover:text-bordo">
        {t.copiar}
      </button>
      {/* role="status": se ve y los lectores de pantalla lo anuncian sin mover el foco. */}
      <p role="status" className="font-bold">
        {mensaje}
      </p>
    </div>
  );
}
