# Contributing to `@cutticat/*` packages

Thank you for your interest in contributing to CuttiCat open-source libraries.

> Workflow for **`@cutticat/*` npm packages** — standalone TypeScript libraries maintained by the
> [CuttiCat npm team](https://gitflic.ru/team/cutticat-npm) on GitFlic and published to
> [npmjs.com](https://www.npmjs.com/org/cutticat).

This guide applies to every package in the `cutticat-npm` team. Copy it into each repository’s
`documents/` folder when onboarding a new package.

## Contents

- [Before you start](#before-you-start)
- [Development setup](#development-setup)
- [Making changes](#making-changes)
- [Code style](#code-style)
- [Tests](#tests)
- [Submitting changes](#submitting-changes)
- [Versioning and releases](#versioning-and-releases)
- [Questions](#questions)

## Before you start

- **Language:** All contributions must be in **English** — code comments, JSDoc, documentation,
  commit messages, and PR descriptions. See [STYLE_GUIDE.md](./STYLE_GUIDE.md).
- **Scope:** One logical change per PR when possible (bug fix, feature, or docs — not everything at
  once).
- **Issues:** For larger changes, open an issue first to discuss approach. For small fixes and
  typos, a PR alone is fine.

## Development setup

### Requirements

- **Node.js** >= 22.0.0
- **pnpm** >= 10.17.0

### Clone and install

```bash
git clone git@gitflic.ru:cutticat-npm/<package-name>.git
cd <package-name>
pnpm install
```

Replace `<package-name>` with the repository you are working on (e.g. `contacts`, `env`,
`zod-extras`).

Packages that depend on other `@cutticat/*` libraries resolve them from
[npmjs](https://www.npmjs.com/org/cutticat) like any other consumer.

### Common commands

See [SCRIPTS.md](./SCRIPTS.md) for full details.

```bash
pnpm run lint          # check style and lint rules
pnpm run lint:fix      # auto-fix safe issues
pnpm run build         # type-check and build (output in dist/)
pnpm run test          # run tests (if the package has them)
```

Run **lint** and **build** before submitting. Run **test** when the package includes a test script.

## Making changes

### Project layout

Source code lives in `lib/`. Tests live in `tests/` and should mirror the `lib/` structure when
practical. See [STRUCTURE.md](./STRUCTURE.md) for package-specific details.

### Public API

- Export the public surface from `lib/index.ts` (barrel re-exports).
- Add **JSDoc** to every exported symbol.
- Avoid breaking changes without a major version bump (see [Versioning](#versioning-and-releases)).

### Dependencies

- Prefer existing `@cutticat/*` packages over duplicating logic.
- Do not introduce circular dependencies between packages.
- Keep `dependencies` minimal; use `devDependencies` for build and test tooling.

## Code style

Follow [STYLE_GUIDE.md](./STYLE_GUIDE.md). Highlights:

- English only in human-readable text
- Biome for formatting and linting (`pnpm run lint`)
- `type` over `interface` (except declaration merging)
- Prefer `undefined` over `null`
- Use utilities from `@cutticat/types` (`DeepReadonly`, `FullyUndefinable`, etc.) when the package
  already depends on it

When unsure, match the surrounding code in the package.

## Tests

Not every package has tests yet. When tests exist:

- Use Node.js built-in `node:test` and `node:assert`
- Place files under `tests/` as `*.test.ts`
- Write test descriptions in English
- Pass mocks via parameters (dependency injection), not global patching

```bash
pnpm run test
```

Add or update tests for behavior you change or fix.

## Submitting changes

### Branches

Use short, descriptive branch names in English:

```text
fix/handle-empty-input
feat/add-parse-options
docs/update-readme-examples
```

### Commits

Write clear commit messages in English. The first line should summarize the change in imperative
mood:

```text
Fix validation for empty strings

Add tests and update JSDoc for edge cases.
```

### Pull requests

Open a PR on GitFlic against `main`. Include:

1. **What** changed and **why**
2. **How** to verify (commands run, manual steps if any)
3. Link to a related issue, if applicable

Before requesting review, confirm locally:

```bash
pnpm run lint
pnpm run build
pnpm run test    # when available
```

### Review

Maintainers may request changes. Address feedback with additional commits on the same branch. Once
approved, changes are merged to `main`.

## Versioning and releases

Packages follow [Semantic Versioning](https://semver.org/):

| Change | Version bump |
| :---: | :---: |
| Breaking API or behavior | **major** |
| New backward-compatible feature | **minor** |
| Bug fix, internal refactor, docs | **patch** |

Releases are published to npmjs by maintainers when a **git tag** matching the package version is
pushed (e.g. `1.2.3`). CI runs lint, test (when configured), build, and publish.

If your change affects multiple `@cutticat/*` packages, mention that in the PR — dependent packages
may need coordinated releases.

## Questions

- **Package-specific layout:** [STRUCTURE.md](./STRUCTURE.md)
- **Scripts and tooling:** [SCRIPTS.md](./SCRIPTS.md)
- **Code conventions:** [STYLE_GUIDE.md](./STYLE_GUIDE.md)

If something is unclear, open an issue in the repository you are contributing to.
