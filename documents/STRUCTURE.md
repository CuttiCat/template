# @cutticat/my-package structure

> File and directory organization of a CuttiCat `@cutticat/*` library (template
> placeholder)

## Contents

- [Overview](#overview)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

Each `@cutticat/*` package is an ESM TypeScript library built with
[tsdown](https://tsdown.dev/). Source lives in `lib/`, tests in `tests/`, build
output in `dist/`.

## Root directory

- `<package-name>/`
  - `lib/` — Library source code
  - `tests/` — Tests (Node.js test runner, native type stripping)
  - `documents/` — Documentation
  - `dist/` — Build artifacts (generated, not committed)
  - `package.json`
  - `tsconfig.json`
  - `tsconfig.build.json`
  - `tsdown.config.ts`
  - `biome.json`
  - `gitflic-ci.yaml`
  - `pnpm-workspace.yaml`
  - `.markdownlint.json`
  - `.editorconfig`
  - `.gitignore`
  - `.gitattributes`
  - `.husky/` — git hooks (`pre-commit`, `pre-push`), installed by `pnpm install`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code extensions
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **package.json** `imports` — subpath import `#/*` → `./lib/*`; tests import
  the code under test through it
- **package.json** `exports` — a single `./dist/index.js`; TypeScript finds
  `index.d.ts` next to it
- **tsconfig.json** — TypeScript 7 for `lib/` and `tests/`; `.ts` import
  extensions and erasable syntax only, so Node.js runs the sources as is;
  `lib` matches the `engines.node` floor and moves with it
- **tsconfig.build.json** — extends tsconfig, `lib/` only, with
  `isolatedDeclarations` for the production build
- **tsdown.config.ts** — entry `lib/index.ts`, output `dist/`, ESM + `.d.ts`
- **biome.json** — lint, format and import order (Markdown formatter off); the rules it
  enforces are listed in [STYLE_GUIDE.md](STYLE_GUIDE.md#checked-by-tools)
- **pnpm-workspace.yaml** — pnpm settings: permissions for dependencies
  (`allowBuilds`, agent skills); tsdown skills are denied; `@cutticat/*` skips the
  one-day `minimumReleaseAge` delay, since our own CI publishes it
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code settings
- **.vscode/extensions.json** — Biome, markdownlint and TypeScript 7
  recommendations
- **gitflic-ci.yaml** — lint → test/build → publish on git tag
