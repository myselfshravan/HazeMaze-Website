// Dependency-free checks for the static site: run with `node --test tests/site.test.mjs`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");

test("every image pair points at files that exist", () => {
  const srcs = [...html.matchAll(/(?:inputSrc|outputSrc):\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length >= 2, "expected at least one input/output pair");
  assert.equal(srcs.length % 2, 0, "every input needs an output");
  for (const src of srcs) {
    assert.ok(existsSync(join(root, src)), `missing image: ${src}`);
  }
});

test("local stylesheet and script are present", () => {
  for (const ref of ["./style.css", "./script.js"]) {
    assert.ok(html.includes(ref), `index.html no longer references ${ref}`);
    assert.ok(existsSync(join(root, ref)), `missing file: ${ref}`);
  }
});

test("page is mobile-ready", () => {
  assert.match(html, /<meta name="viewport"/);
});
