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
  - `tests/` — Tests (Node.js test runner + tsx)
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
  - `.cursorignore`
  - `.gitattributes`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code / Cursor extensions
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **tsconfig.json** — TypeScript for `lib/` and `tests/`; path alias `@/*` →
  `./lib/*`
- **tsconfig.build.json** — extends tsconfig, `lib/` only for production build
- **tsdown.config.ts** — entry `lib/index.ts`, output `dist/`, ESM + `.d.ts`
- **biome.json** — lint and format
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code / Cursor settings
- **.vscode/extensions.json** — Biome + markdownlint recommendations
- **gitflic-ci.yaml** — lint → test → build → publish on git tag
