# Package scripts

> Documentation for [`package.json`](../package.json) scripts

## Contents

- [Overview](#overview)
- [Requirements](#requirements)
- [Build](#build)
- [Packing](#packing)
- [Testing](#testing)
- [Linting and formatting](#linting-and-formatting)

## Overview

Scripts for developing, building, and checking code quality in a `@cutticat/*` library.

## Requirements

- **Node.js**: >= 22.18.0
- **pnpm**: >= 10.17.0

## Build

### `build`

```bash
pnpm run build
```

**Description**: Type-checks TypeScript and builds the library via tsdown  
**Command**: `tsc --noEmit -p ./tsconfig.build.json && tsdown`  
**Output**: Files in `dist/` (`index.js`, `index.d.ts`, source maps)

### `clean`

```bash
pnpm run clean
```

**Description**: Removes build artifacts  
**Command**: `rimraf ./dist`

## Packing

`prepack` / `postpack` run automatically on `pnpm pack` and `pnpm publish`.
Relative README links (`documents/…`) become GitFlic blob URLs for npm; git
keeps the relative ones.

### `prepack`

```bash
pnpm run prepack
```

**Description**: Rewrites relative destinations in `README.md` via
[`@cutticat/md-url-map`](https://www.npmjs.com/package/@cutticat/md-url-map)
**Command**: `md-url-map pack`  

### `postpack`

```bash
pnpm run postpack
```

**Description**: Restores `README.md` in the working tree after packing  
**Command**: `git checkout -- README.md`  

## Testing

### `test`

```bash
pnpm run test
```

**Description**: Runs tests  
**Command**: `tsx --test "./tests/**/*.test.ts"`

### `test:watch`

```bash
pnpm run test:watch
```

**Description**: Runs tests in watch mode  
**Command**: `tsx --test --watch "./tests/**/*.test.ts"`

### `test:coverage`

```bash
pnpm run test:coverage
```

**Description**: Runs tests with coverage report  
**Command**: `tsx --test --experimental-test-coverage "./tests/**/*.test.ts"`

## Linting and formatting

Uses [Biome](https://biomejs.dev/) for style checks and formatting.

### `lint`

```bash
pnpm run lint
```

**Description**: Checks code against rules and reports issues  
**Command**: `biome check .`

### `lint:fix`

```bash
pnpm run lint:fix
```

**Description**: Automatically fixes safe issues  
**Command**: `biome check --write .`

### `lint:fix:unsafe`

```bash
pnpm run lint:fix:unsafe
```

**Description**: Aggressive auto-fix (including potentially unsafe changes)  
**Command**: `biome check --write --unsafe .`  
**Warning**: May introduce unwanted changes

### `format`

```bash
pnpm run format
```

**Description**: Formats files according to project settings  
**Command**: `biome format --write .`

### `format:check`

```bash
pnpm run format:check
```

**Description**: Checks formatting without making changes  
**Command**: `biome format .`  
**Usage**: In CI/CD for verification without auto-fix
