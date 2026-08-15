# CuttiCat Open Source Style Guide

> Code style for **`@cutticat/*` npm packages** — public TypeScript libraries maintained on
> [GitFlic](https://gitflic.ru/team/cutticat-npm) and published to
> [npmjs.com](https://www.npmjs.com/org/cutticat).

This guide applies to every package in the `cutticat-npm` organization. Copy it into each
repository’s `documents/` folder when onboarding a new package.

## Table of contents

- [Imports](#imports)
- [Languages](#languages)
- [Naming](#naming)
- [Null and undefined](#null-and-undefined)
- [Types and interfaces](#types-and-interfaces)
- [Files](#files)
- [Formatting](#formatting)
- [Markdown](#markdown)
- [Recommendations](#recommendations)
- [Tests](#tests)
- [React (when applicable)](#react-when-applicable)
- [Rule violations](#rule-violations)

## Imports

### Import order

Imports must appear in this order as **one continuous block** (no blank lines
between import lines):

1. **Node.js built-ins** (with the `node:` prefix)
2. **Third-party packages**
3. **`@cutticat/*` packages** (sibling libraries from the same org)
4. **Package path aliases** (e.g. `@/`), only if the package already defines them
5. **Relative imports** within the package (`../` and `./` — see below)

```typescript
// ✅ Correct
import { randomUUID } from "node:crypto"
import { Readable } from "node:stream"
import { z } from "zod"
import { toCamelCase } from "@cutticat/text"
import type { DeepReadonly } from "@cutticat/types"
import { ParseError } from "@/errors/ParseError.js"
import type { RootNode } from "../ir/types/index.js"
import { mapPattern } from "./internal/map-pattern.js"
import type { Parser } from "./Parser.js"
```

### Relative imports

In standalone npm libraries, source lives under `lib/`. Use relative imports
between modules in the same package.

#### Depth and path shape

- Prefer `./` for siblings and a single `../` for the parent directory
- Avoid paths two or more levels up (`../../`) — restructure modules instead
- If deep links are unavoidable and the package already standardizes on `@/`,
  use `@/` rather than stacking `../`

#### Sort order among relative imports

After groups 1–4 above:

1. **Farther up first** — more `../` segments come higher in the file
   (`../../` before `../` before `./`)
2. **Directories before files** at the same depth — `./dir/...` before
   `./file.js`; same for `../dir/...` vs `../file.js`
3. **Alphabetical by specifier** when depth and dir/file shape are equal

```typescript
// ✅ Correct — farther parents first; ./dir before ./file
import { ParseError } from "../../errors/ParseError.js"
import type { RootNode } from "../ir/types/index.js"
import { helper } from "./helpers/format.js"
import type { Config } from "./config.js"

// ❌ Wrong — ./ before ../; file before directory at the same level
import type { Config } from "./config.js"
import { helper } from "./helpers/format.js"
import type { RootNode } from "../ir/types/index.js"
```

```typescript
// ❌ Wrong — deep relative when the layout can be flattened (or use `@/`)
import { something } from "../../internal/something.js"
```

If a consuming **application** uses `@/`, that is an app-level convention. Do
not introduce `@/` inside `@cutticat/*` library source unless **this** package
already configures and documents it (for example in `tsconfig` `paths`).

### File extensions

Always include the `.js` extension in import specifiers (even for `.ts` source
files) when the project enables `verbatimModuleSyntax`.

```typescript
// ✅ Correct
import { toCamelCase } from "./cases.js"

// ❌ Wrong
import { toCamelCase } from "./cases"
```

### Type-only imports

Use `import type` for type-only imports:

```typescript
// ✅ Correct
import type { ComponentProps } from "react"
import { useState, type FC } from "react"
import type { DeepReadonly } from "@cutticat/types"
```

## Languages

### English only

**All human-readable text in these repositories must be written in English.**

This includes:

- Identifiers (variables, functions, types, classes) — already English by convention
- **JSDoc** on public and private API
- **Inline comments**
- **Error messages**, assertion text, and log messages emitted by library code
- **README**, `documents/`, CHANGELOG, and other docs
- **Test names** and test failure messages
- **Commit messages**, branch names, PR titles, and issue descriptions (English preferred;
  consistency matters more than perfection)

User-facing UI copy in applications that *consume* these libraries may be localized separately. The
libraries themselves stay English.

### JSDoc

**JSDoc is required for all public API** (exported functions, types, classes, and constants intended
for consumers).

- **Required** — exported symbols
- **Optional but encouraged** — internal helpers when behavior is non-obvious

Format:

- **Single-line**: `/** Short description. */`
- **Multi-line**:

```typescript
/**
 * Longer description spanning
 * multiple lines when needed.
 */
```

```typescript
// ✅ Correct (single-line)
/** Converts a string to camelCase. */
export function toCamelCase(value: string): string {}

// ✅ Correct (multi-line)
/**
 * Loads a user record by id.
 * Results are cached for five minutes.
 */
export async function fetchUser(id: string): Promise<User> {}

// ❌ Wrong (single-line with unnecessary line breaks)
/**
 * Short comment
 */
export function format() {}
```

### Code comments

- **Section headers** (State, Effects, Handlers, Render, Utils) — English
- **Explanatory comments** — English

```typescript
// ✅ Correct
export const processBatch = () => {
  // State

  const [count, setCount] = useState(0)

  // Sync with server because responses are cached upstream
  useEffect(() => {
    syncWithServer()
  }, [count])

  // Render

  return count
}
```

## Naming

### Constants

All constants use **camelCase**:

```typescript
// ✅ Correct
export const defaultConfigNames: readonly string[] = ["config.json"]
export const defaultTimeout: number = 5000
export const secondsPer = {
  minute: 60,
  hour: 60 * 60,
}

// ❌ Wrong
export const DEFAULT_CONFIG_NAMES = ["config.json"]
export const DefaultConfigNames = ["config.json"]
```

### Types, interfaces, and classes

Use **PascalCase** for:

- `type` aliases
- `interface` (rare — see [type vs interface](#type-vs-interface))
- `class`

```typescript
// ✅ Correct
export type ComponentProps = {}
export type UserMetadata = {}
export interface ApiResponse {}
export class ApiClient {}

// ❌ Wrong
export type componentProps = {}
export type userMetadata = {}
```

### Private class fields and methods

Private fields and methods start with an **underscore** (`_`):

```typescript
// ✅ Correct
export class ApiClient {
  private readonly _baseUrl: string
  private readonly _timeout: number

  private _makeRequest() {}
}

// ❌ Wrong
export class ApiClient {
  private readonly baseUrl: string
  private makeRequest() {}
}
```

### Functions and variables

Use **camelCase**:

```typescript
// ✅ Correct
export function handleClick() {}
export function formatDate() {}
const userId = "123"

// ❌ Wrong
export function HandleClick() {}
export function format_date() {}
```

### File names

- **Third-party conventions**: follow the library’s own naming if you add config or generated files
- **Single primary export** (component, class, schema, type module): `PascalCase` — e.g.
  `UserTable.tsx`, `DatabaseSchema.ts`. If a file contains many peers with no clear centerpiece, use
  `kebab-case`
- **Hooks**: `kebab-case.ts` — e.g. `use-map-variant.ts`
- **Everything else**: `kebab-case` (utilities, helpers, etc.)
- **Other patterns** (camelCase file names, `UPPER_CASE`, etc.) — avoid

## Null and undefined

### Prefer undefined

**Always prefer `undefined` over `null`**, except when:

1. Checking nullability explicitly (`value == null`)
2. Interoping with third-party code (external APIs, browser APIs)
3. A specific case truly requires `null`

```typescript
// ✅ Correct
export type UserMetadata = {
  name: string | undefined
  email: string | undefined
  age: number | undefined
}

function getUser(id: string): Promise<UserMetadata | undefined> {
  // ...
}

// Nullability check (allowed)
if (value == null) {
  throw new Error("Value is required")
}

// Browser APIs may return null (allowed)
const element = document.getElementById("id") ?? undefined
```

**Note:** Preferring `undefined` is about the *value*, not always the syntax. Use `?` or `|
undefined` as context requires. In `@cutticat/*` packages, prefer the `FullyUndefinable` utility
from `@cutticat/types` when both optional styles should be accepted.

### Operators

- `??` — default values
- `== null` — checks both `null` and `undefined`
- `?.` — optional chaining

```typescript
// ✅ Correct
const name = user.name ?? undefined
const userId = user.id ?? "none"
logger?.debug(`User: ${userId}`)

if (value == null) {
  throw new Error("Value is required")
}
```

## Types and interfaces

### type vs interface

**Prefer `type` for all object shapes.** Use `interface` only when declaration merging is required
(extending types from external libraries).

- `type` — objects, unions, intersections, and complex types
- `export type` — exporting types
- `interface` — declaration merging only

```typescript
// ✅ Correct
export type ComponentProps = {
  title: string
  description?: string | undefined
}

export type UserMetadata = {
  id: string
  name: string | undefined
}

export type Status = "pending" | "success" | "error"

// ✅ Correct (declaration merging)
declare module "react" {
  interface CSSProperties {
    "--custom-property"?: string | undefined
  }
}

// ❌ Wrong
export interface ComponentProps {
  title: string
}

// ✅ Correct
export type ComponentProps = {
  title: string
}
```

### Optional properties

**In most cases, support both optional styles** (`?` and `| undefined`). In `@cutticat/*` packages,
use `FullyUndefinable` from `@cutticat/types`.

In object types, prefer explicit `| undefined` for optional fields:

```typescript
// ✅ Correct
export type UserMetadata = {
  id: string
  name: string | undefined
  email: string | undefined
  age: number | undefined
}

// ⚠️ Allowed, but FullyUndefinable is preferred
export type UserMetadata = {
  id: string
  name?: string | undefined
  email?: string | undefined
}
```

Optional class fields may use `?`:

```typescript
// ✅ Correct
export class ApiClient {
  public readonly timeout?: number
  private readonly _logger?: Logger | undefined
}
```

### Type utilities

Use utilities from **`@cutticat/types`** in packages that depend on it:

- `DeepReadonly<T>` — deeply readonly types
- `FullyUndefinable<T>` — optional properties supporting both `?` and `| undefined`

#### FullyUndefinable

```typescript
// ✅ Correct
import type { FullyUndefinable } from "@cutticat/types"

export type ApiOptions = FullyUndefinable<{
  baseUrl: string
  timeout: number
  retries: number
}>

const options1: ApiOptions = { baseUrl, timeout } // ✅
const options2: ApiOptions = { baseUrl, timeout, retries: undefined } // ✅
```

#### Extending types with FullyUndefinable

```typescript
// ✅ Correct
import type { FullyUndefinable } from "@cutticat/types"

export type ApiOptions = FullyUndefinable<{
  baseUrl: string
  timeout: number
}>

export type ExtendedApiOptions = ApiOptions &
  FullyUndefinable<{
    retries: number
    headers: Record<string, string>
  }>
```

## Files

### Project layout

`@cutticat/*` libraries follow a common layout:

- **`lib/`** — all library source code and public API
- **`tests/`** — test files (mirror `lib/` structure when practical)
- **`documents/`** — contributor docs (this guide, STRUCTURE, SCRIPTS)
- **`dist/`** — build output (generated, not edited by hand)

See `documents/STRUCTURE.md` in each package for package-specific details.

### File structure

Order sections inside a source file as follows:

1. Imports (in the order above)
2. Types
3. Constants
4. Functions / classes
5. Exports — **inline** (see [Exports](#exports))

```typescript
// ✅ Correct
import { toCamelCase } from "@cutticat/text"
import type { UserMetadata } from "./types.js"

export type FormatOptions = {
  locale: string | undefined
}

const defaultLocale = "en"

export function formatName(name: string, options: Readonly<FormatOptions>) {
  // ...
}
```

### Exports

**Export symbols inline at the point of declaration:**

```typescript
// ✅ Correct
export const myConstant = 42

export type MyType = string | number

export function myFunction() {}

// ❌ Wrong
const myFunction = () => {}

export { myFunction }
```

Only re-export from barrel files (`lib/index.ts`) when aggregating submodules.

## Formatting

### Biome

Packages use [Biome](https://biomejs.dev/) for linting and formatting. Typical shared settings:

```json
{
  "$schema": "https://biomejs.dev/schemas/2.4.6/schema.json",
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
  "assist": { "actions": { "source": { "organizeImports": "off" } } },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "javascript": {
    "formatter": {
      "semicolons": "asNeeded",
      "trailingCommas": "es5",
      "arrowParentheses": "asNeeded"
    }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "style": { "noNonNullAssertion": "off" },
      "suspicious": { "noExplicitAny": "warn" }
    }
  }
}
```

Key settings:

- **Indent**: 2 spaces
- **Line width**: 100 characters
- **Semicolons**: as needed
- **Trailing commas**: ES5 style
- **`organizeImports`**: `off` — import order is manual (see [Imports](#imports))
- **`$schema`**: match the Biome version in `package.json` — see
  [biomejs.dev](https://biomejs.dev/)
- **TypeScript line width**: Biome `lineWidth` **100** (source). Markdown docs
  follow markdownlint **100** — see [Markdown](#markdown)

### Section comments

Use comments to structure longer functions and components. Section comments are in **English** and
surrounded by **blank lines** on both sides, except when the comment is the first line inside a
block:

```typescript
// ✅ Correct
export const processItems = (items: readonly Item[]) => {
  // Setup

  const buffer: Item[] = []

  // Process

  for (const item of items) {
    buffer.push(transform(item))
  }

  // Return

  return buffer
}
```

### Blank lines

Separate logical blocks with blank lines:

- Between class sections
- Between functions / methods
- Between variable declarations and subsequent statements (unless a short block reads better
  compact)

**Consecutive control-flow statements** (`if`, `for`, `while`, `try`) on separate lines should use
**consistent** formatting:

```typescript
// ✅ Correct
if (a) b
if (c) d

// ✅ Correct
if (a) {
  b
}

if (c) {
  d
}

// ❌ Wrong (inconsistent)
if (a)
  b
if (c) d
```

### Switch vs if-else

**Prefer `switch` over `if-else` chains** when there are three or more branches:

```typescript
// ✅ Correct
function getStatusColor(status: string) {
  switch (status) {
    case "success":
      return "green"

    case "error":
      return "red"

    case "warning":
      return "yellow"

    default:
      return "gray"
  }
}

// ⚠️ OK for two branches
if (status === "success") return "green"
else return "red"

// ❌ Wrong for three or more branches
if (status === "success") return "green"
else if (status === "error") return "red"
else if (status === "warning") return "yellow"
else return "gray"
```

### Braces in control flow

Prefer single-statement `if` / `for` / `while` **without braces**. Use braces when it improves
alignment across consecutive statements:

```typescript
// ✅ Correct
if (a) b
if (c) d

// ✅ Correct
if (a) {
  b
}

if (c) {
  d
}
```

### Function hoisting

Functions hoist in JavaScript/TypeScript — defining helpers after use is allowed:

```typescript
// ✅ Correct (utils after use)
export const buildLabel = (value: string) => {
  return helper(value)

  // Utils

  function helper(input: string) {
    return input.trim()
  }
}
```

**Helpers used in only one function should live at the bottom of that function** (after the main
logic), not at the top.

## Markdown

Package docs under `documents/`, README, and other `.md` files should stay
lint-clean under **markdownlint** (DavidAnson), which many editors apply on
save.

When practical, check:

```bash
npx --yes markdownlint-cli2 "documents/**/*.md" "README.md"
```

### Prefer native Markdown over code fences

If content can be expressed with Markdown primitives, **do not** wrap it in a
fenced code block (` ``` ` / ` ```text `).

Prefer:

- Nested **lists** — directory trees, package layout, hierarchies
- **Tables** — comparisons, path → role mappings
- **Headings** and paragraphs — document sections
- Task lists `- [ ]` — plans and checklists

Example — package layout as a list, not a `text` fence:

- `lib/` — library source and public API
- `tests/` — tests (mirror `lib/` when practical)
- `documents/` — contributor docs
- `dist/` — build output (generated)

Keep fences for **real code**, shell commands, JSON/YAML, diffs, and samples
where whitespace or syntax highlighting matters.

### Tables (MD060)

Use the **compact** style: spaces immediately after `|` and before `|`.

```markdown
<!-- ✅ -->
| Column A | Column B |
| --- | --- |
| value | value |

<!-- ❌ -->
| Column A | Column B |
|----------|----------|
|value|value|
```

Separator row: `| --- | --- |` (with spaces), not `|--------|--------|`.

### Links (MD034)

Bare URLs are not allowed.

```markdown
<!-- ✅ -->
Docs: [Biome](https://biomejs.dev/)
See [STRUCTURE.md](STRUCTURE.md)

<!-- ✅ also fine -->
<https://biomejs.dev/>

<!-- ❌ -->
https://biomejs.dev/
```

Prefer `[label](url)` in prose.

### Line length (MD013)

Aim for **100 characters** per line in Markdown prose (same as Biome `lineWidth`
for TypeScript).

- Wrap long sentences
- Prefer short link labels over huge bare paths in paragraphs
- Long lines inside fenced code are usually acceptable; prose is not
- Wide table rows are often unavoidable; do not force awkward wraps

Ship a package-root `.markdownlint.json` so editors and CI match this intent:

```json
{
  "MD013": {
    "line_length": 100,
    "code_blocks": false,
    "tables": false
  }
}
```

Recommend Biome + markdownlint in `.vscode/extensions.json` (committed alongside
`.vscode/settings.json`). Keep the JSON Biome-formatted (single-line array):

```json
{
  "recommendations": ["biomejs.biome", "DavidAnson.vscode-markdownlint"]
}
```

### Other common rules

- Blank lines around headings, lists, tables, and fences when the linter
  requires them
- ATX headings: `# Heading` (not `===` underlines)
- Keep list markers and fence languages consistent within a file

## Recommendations

### Error handling

Use standard `Error` (or a documented subclass) with **English messages**:

```typescript
// ✅ Correct
if (value == null) {
  throw new Error("Value is required")
}
```

### Nullability checks

```typescript
// ✅ Correct
if (value == null) {
  throw new Error("Value is required")
}

if (user == null) return undefined
```

### Async/await

Prefer `async/await` over `.then()` chains. Annotate return types as `Promise<T>`:

```typescript
// ✅ Correct
export async function fetchUser(id: string): Promise<User | undefined> {
  const response = await fetch(`/api/users/${id}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return (await response.json()) as User
}
```

Parallel work — `Promise.all`:

```typescript
// ✅ Correct
const [user, posts] = await Promise.all([
  fetchUser(userId),
  fetchPosts(userId),
])
```

Handle errors with `try/catch` or rethrow. Do not swallow exceptions silently.

### Readonly and DeepReadonly

Wrap object parameters that must not be mutated:

```typescript
import type { DeepReadonly } from "@cutticat/types"

// ✅ Correct
export function processUser(user: Readonly<User>) {}
export function processConfig(config: DeepReadonly<Config>) {}

export const defaultConfigNames: readonly string[] = ["config.json"]
const readonlyData: readonly number[] = [1, 2, 3]
```

### Exporting types

Always `export type`:

```typescript
// ✅ Correct
export type UserMetadata = {}
export type ApiOptions = {}

// ❌ Wrong
export interface UserMetadata {}
```

### Arrow functions

Prefer expression bodies without braces when the body is a single expression:

```typescript
// ✅ Correct
const doubled = numbers.map(n => n * 2)
const filtered = items.filter(item => item.isActive)

// ❌ Wrong (unnecessary braces and return)
const doubled = numbers.map(n => {
  return n * 2
})

// ✅ Correct (multiple statements need braces)
const processed = items.map(item => {
  const value = processItem(item)
  return value.result
})
```

## Tests

### Runner and assertions

Node.js packages use the built-in test runner and assertions:

```typescript
import assert from "node:assert"
import { test } from "node:test"
import { toCamelCase } from "../lib/strings/cases.js"

test("toCamelCase converts strings correctly", () => {
  assert.strictEqual(toCamelCase("hello world"), "helloWorld")
  assert.strictEqual(toCamelCase("hello-world"), "helloWorld")
})
```

Run tests with:

```bash
pnpm run test
```

### Naming and layout

- **Files**: `*.test.ts` under `tests/`
- **Layout**: mirror `lib/` — e.g. `lib/strings/cases.ts` → `tests/strings/cases.test.ts`
- **Descriptions**: short English phrase describing the behavior under test

### Async tests

```typescript
test("translate returns result on success", async () => {
  const result = await translate({ text: "Hello", source: "en", target: "de", fetch: mockFetch })
  assert.strictEqual(result.translatedText, "Hallo")
})

test("translate throws on HTTP 400", async () => {
  await assert.rejects(
    () => translate({ text: "test", source: "en", target: "de", fetch: mockFetch400 }),
    /400/,
  )
})
```

### Mocks

Pass mocks through **parameters** (dependency injection). Avoid global patching when a parameter
suffices.

## React (when applicable)

Some packages or downstream apps use React. These rules apply **only when you are writing React
components** — most `@cutticat/*` libraries are plain TypeScript modules.

### Component section order

1. **State** — `useState`, `useRef`
2. **Effects** — `useEffect`
3. **Handlers** — `useCallback`
4. **Render** — JSX
5. **Utils** — helpers private to the component

```typescript
// ✅ Correct
export const MyComponent: FC<Props> = ({ value, onChange }) => {
  // State

  const [internalValue, setInternalValue] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  // Effects

  useEffect(() => {
    setInternalValue(value)
  }, [value])

  // Handlers

  const handleChange = useCallback(
    (newValue: string) => {
      const formatted = formatValue(newValue)
      setInternalValue(formatted)
      onChange?.(formatted)
    },
    [onChange],
  )

  // Render

  return (
    <input ref={inputRef} value={internalValue} onChange={e => handleChange(e.target.value)} />
  )

  // Utils

  function formatValue(v: string) {
    return v.trim()
  }
}
```

### useCallback and useMemo

```typescript
// ✅ Correct
const handleClick = useCallback(() => {
  // handler body
}, [dependencies])

const memoizedValue = useMemo(() => expensiveCalculation(), [dependencies])

// ❌ Wrong (new function every render when passed to children)
const handleClick = () => {}

// ❌ Wrong (unnecessary braces)
const memoizedValue = useMemo(() => {
  return expensiveCalculation()
}, [dependencies])
```

Use `useCallback` for handlers passed to children or used in hook dependency arrays. Use `useMemo`
for expensive derived values.

## Rule violations

### Checking compliance

```bash
pnpm run lint        # check
pnpm run lint:fix    # auto-fix
pnpm run format      # format
```

CI runs `lint`, `test` (when present), and `build` on every push; publish runs on version tags.

### Common review findings

1. **Non-English text** in JSDoc, comments, errors, tests, or docs
2. **Missing JSDoc** on exported API
3. **Wrong JSDoc shape** — single-line `/** Text. */`; multi-line with `*` on each line
4. **Section comments not in English** — use State, Effects, Handlers, Render, Utils
5. **Deep relative imports** (`../../`) without restructuring or an established
   `@/` alias — see [Relative imports](#relative-imports)
6. **Relative imports out of depth order** — farther `../` first; `./dir/`
   before `./file.js`
7. **Constants in UPPER_CASE or PascalCase** — use camelCase
8. **Private fields without `_` prefix**
9. **`null` instead of `undefined`** — except third-party interop
10. **Mutable object parameters** without `Readonly` / `DeepReadonly`
11. **Optional properties** without `| undefined` when required by package
    conventions
12. **`if-else` chains** with three or more branches — use `switch`
13. **Inconsistent formatting** across consecutive `if` statements
14. **Trailing exports** — use inline `export`
15. **Arrow functions** with redundant `{ return ... }` for single expressions
16. **Section comments** without surrounding blank lines (except at block start)
17. **Tests not using `node:test`** / `node:assert`
18. **Global mocks** instead of injected dependencies
19. **Wrong file naming** — see [File names](#file-names)
20. **Markdown** — bare URLs, tight tables, or directory trees in `text` fences
    instead of lists — see [Markdown](#markdown)

### Automatic formatting

Biome applies most formatting rules when you run `pnpm run lint:fix` or `pnpm run format`.

---

> **Tip:** When unsure, match existing code in the package and this guide. Consistency beats
> theoretical perfection. For contribution workflow, see `documents/CONTRIBUTING.md` (when
> available).
