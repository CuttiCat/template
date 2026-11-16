import assert from "node:assert"
import { test } from "node:test"
import { greet } from "#/example.ts"

test("greet returns a greeting", () => {
  assert.strictEqual(greet("CuttiCat"), "Hello, CuttiCat!")
})
