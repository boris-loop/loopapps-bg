import assert from "node:assert/strict";
import test from "node:test";
import { toggledProductUrl } from "../src/fragments.ts";

const page = "https://loopapps.bg/?source=directory";

test("selecting a product, switching and clearing preserve the page query", () => {
  const first = toggledProductUrl(page, "field-brief");
  assert.equal(first, page + "#field-brief");
  const second = toggledProductUrl(first, "copyproof-title");
  assert.equal(second, page + "#copyproof-title");
  assert.equal(toggledProductUrl(second, "copyproof-title"), page);
});

test("selecting the same product clears an encoded direct link", () => {
  assert.equal(
    toggledProductUrl(page + "#copyproof%2Dtitle", "copyproof-title"),
    page,
  );
});

test("another section or a malformed fragment can be replaced", () => {
  for (const hash of ["#contact", "#%ZZ"]) {
    assert.equal(
      toggledProductUrl(page + hash, "field-brief"),
      page + "#field-brief",
    );
  }
});
