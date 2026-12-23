import assert from "node:assert/strict";
import { test } from "node:test";

import { clampToSheet, distanceInMetres, snapToAxis } from "../lib/measure.ts";

/** Cotas escritas en los planos, con sus extremos en píxeles. */
const dimensions = [
  { name: "ancho del estar de planta alta", metres: 5.55, pixels: 410 },
  { name: "ancho del ambiente flexible", metres: 4.04, pixels: 298 },
  { name: "largo del estar y comedor", metres: 6.33, pixels: 468 },
  { name: "ancho del dormitorio principal", metres: 3.36, pixels: 250 },
];

for (const { name, metres, pixels } of dimensions) {
  test(`mide el ${name} con menos de 3 cm de error`, () => {
    const measured = distanceInMetres({ x: 0, y: 0 }, { x: pixels, y: 0 });
    assert.ok(Math.abs(measured - metres) < 0.03, `${measured.toFixed(3)} m`);
  });
}

test("endereza las medidas casi horizontales y casi verticales", () => {
  assert.deepEqual(snapToAxis({ x: 0, y: 0 }, { x: 100, y: 5 }), { x: 100, y: 0 });
  assert.deepEqual(snapToAxis({ x: 0, y: 0 }, { x: -5, y: -100 }), { x: 0, y: -100 });
});

test("respeta las medidas en diagonal", () => {
  assert.deepEqual(snapToAxis({ x: 0, y: 0 }, { x: 100, y: 40 }), { x: 100, y: 40 });
});

test("mantiene el cursor dentro de la lámina", () => {
  assert.deepEqual(clampToSheet({ x: -3, y: 900 }, 835, 600), { x: 0, y: 600 });
});
