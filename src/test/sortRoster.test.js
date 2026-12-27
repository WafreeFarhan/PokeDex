import { test } from "node:test";
import assert from "node:assert/strict";
import { sortRoster } from "../sortRoster.mjs";

const fixture = [
  { id: 7, name: "Squirtle" },
  { id: 1, name: "Bulbasaur" },
  { id: 133, name: "Eevee" },
];

function ids(records) {
  return records.map((pokemon) => pokemon.id);
}

test("Name A–Z sorts names ascending", () => {
  assert.deepStrictEqual(ids(sortRoster(fixture, "Name A–Z")), [1, 133, 7]);
});

test("Name Z–A sorts names descending", () => {
  assert.deepStrictEqual(ids(sortRoster(fixture, "Name Z–A")), [7, 133, 1]);
});

test("Roster order keeps the received order", () => {
  assert.deepStrictEqual(ids(sortRoster(fixture, "Roster order")), [7, 1, 133]);
});

test("sorting does not change the input", () => {
  sortRoster(fixture, "Name A–Z");
  assert.deepStrictEqual(ids(fixture), [7, 1, 133]);
});

test("empty input gives an empty result", () => {
  assert.deepStrictEqual(sortRoster([], "Name A–Z"), []);
});
