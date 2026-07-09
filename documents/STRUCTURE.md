# @cutticat/my-package structure

> File and directory organization of a CuttiCat `@cutticat/*` library (template placeholder)

## Contents

- [Overview](#overview)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

Each `@cutticat/*` package is an ESM TypeScript library built with [tsdown](https://tsdown.dev/). Source lives in `lib/`, tests in `tests/`, build output in `dist/`.

## Root directory

```txt
<package-name>/
├── lib/                     # Library source code
├── tests/                   # Tests (Node.js test runner + tsx)
├── documents/               # Documentation
├── dist/                    # Build artifacts (generated, not committed)
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── tsdown.config.ts
├── biome.json
├── gitflic-ci.yaml
├── pnpm-workspace.yaml
├── .editorconfig
├── .gitignore
├── .cursorignore
├── .gitattributes
├── LICENSE.txt
└── README.md
```

## Configuration

- **tsconfig.json** — TypeScript for `lib/` and `tests/`; path alias `@/*` → `./lib/*`
- **tsconfig.build.json** — extends tsconfig, `lib/` only for production build
- **tsdown.config.ts** — entry `lib/index.ts`, output `dist/`, ESM + `.d.ts`
- **biome.json** — lint and format
- **gitflic-ci.yaml** — lint → test → build → publish on git tag
