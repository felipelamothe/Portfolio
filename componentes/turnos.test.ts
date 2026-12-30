import assert from "node:assert/strict";
import { test } from "node:test";
import { hora, sePisan } from "./turnos.ts";

const guardado = { inicio: 645, fin: 690 }; // 10:45 a 11:30

test("rechaza el mismo horario y las superposiciones parciales", () => {
  assert.equal(sePisan(guardado, { inicio: 645, fin: 690 }), true);
  assert.equal(sePisan(guardado, { inicio: 615, fin: 660 }), true);
  assert.equal(sePisan({ inicio: 675, fin: 720 }, guardado), true);
});

test("acepta turnos consecutivos, antes y después", () => {
  assert.equal(sePisan(guardado, { inicio: 600, fin: 645 }), false);
  assert.equal(sePisan(guardado, { inicio: 690, fin: 735 }), false);
});

test("escribe la hora con dos dígitos en los minutos", () => {
  assert.equal(hora(600), "10:00");
  assert.equal(hora(645), "10:45");
});
