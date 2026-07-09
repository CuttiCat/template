import assert from "node:assert"
import { test } from "node:test"
import { greet } from "@/example.js"

test("greet returns a greeting", () => {
  assert.strictEqual(greet("CuttiCat"), "Hello, CuttiCat!")
})
