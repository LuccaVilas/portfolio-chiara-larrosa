import assert from "node:assert/strict";
import { test } from "node:test";

import { shortestTurn } from "../lib/heading.ts";

test("gira por el lado más corto al cruzar el norte", () => {
  assert.equal(shortestTurn(350, 10), 370);
  assert.equal(shortestTurn(10, 350), -10);
});

test("conserva las vueltas acumuladas", () => {
  assert.equal(shortestTurn(730, 20), 740);
});

test("no gira si la dirección es la misma", () => {
  assert.equal(shortestTurn(-58, 302), -58);
});
