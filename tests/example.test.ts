import assert from "node:assert/strict"
import { test } from "node:test"
import { greet } from "#/example.ts"

test("greet returns a greeting", () => {
  assert.equal(greet("CuttiCat"), "Hello, CuttiCat!")
})
