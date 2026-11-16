# @cutticat/my-package

Starter template for a new [`@cutticat/*`](https://www.npmjs.com/org/cutticat) TypeScript library
(`my-package` is a placeholder — rename before publishing).

> **This repository is a template, not a publishable package.** Follow
> [documents/SETUP.md](./documents/SETUP.md) after creating a new repository.

## What's included

- **TypeScript** ESM library (`lib/` → `dist/` via [tsdown](https://tsdown.dev/))
- **Biome** for lint and format
- **Node.js test runner** on native type stripping, no loader (`tests/`)
- **GitFlic CI** — lint, test, build, publish on tag ([`gitflic-ci.yaml`](./gitflic-ci.yaml))
- **Documentation** — structure, scripts, style guide, contributing

## Quick start (new package)

### Download into the current directory

Run in an **empty** directory (do **not** fork — copy the template only):

```bash
git clone --depth 1 https://gitflic.ru/project/cutticat-npm/template.git . && rm -rf .git
```

With SSH:

```bash
git clone --depth 1 git@gitflic.ru:cutticat-npm/template.git . && rm -rf .git
```

Then `git init`, create a project on [GitFlic](https://gitflic.ru/team/cutticat-npm), and follow
[documents/SETUP.md](./documents/SETUP.md).

### Or use GitFlic UI

Create a project **from template** on GitFlic (not a fork).

### After download

1. Work through [documents/SETUP.md](./documents/SETUP.md).
2. Replace example code in `lib/` and `tests/`.
3. Run:

```bash
pnpm install
pnpm run lint
pnpm run test
pnpm run build
```

## Example API (replace me)

```typescript
import { greet } from "@cutticat/my-package"

greet("world") // "Hello, world!"
```

## Documentation

- [Setup checklist](./documents/SETUP.md) — **start here** for a new package
- [Project structure](./documents/STRUCTURE.md)
- [Scripts](./documents/SCRIPTS.md)
- [Style guide](./documents/STYLE_GUIDE.md)
- [Contributing](./documents/CONTRIBUTING.md)

## Requirements

- Node.js >= 24.14.0
- pnpm >= 12.21.0
- TypeScript >= 7.0.2
