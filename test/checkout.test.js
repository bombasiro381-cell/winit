import test from "node:test";
import assert from "node:assert/strict";
import { applyPromo } from "../src/billing/checkout.js";

test("applyPromo handles missing promo", () => {
  assert.equal(applyPromo({ totalCents: 1000 }, undefined), 1000);
});
