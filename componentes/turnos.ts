// Minutos desde las 00:00. El fin no se incluye: 10:00 a 10:45 y 10:45 a 11:30 conviven,
// igual que el rango '[)' de la restricción de PostgreSQL en Cetis.
export type Turno = { inicio: number; fin: number };

export const sePisan = (a: Turno, b: Turno) => a.inicio < b.fin && b.inicio < a.fin;

export const hora = (minutos: number) => `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;
