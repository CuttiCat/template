# New package setup

> Checklist after creating a repository from the CuttiCat npm package template.

## 0. Get the template

**Do not fork** the template repository — start from a copy.

### Empty directory (current folder)

```bash
git clone --depth 1 https://gitflic.ru/project/cutticat-npm/template.git . && rm -rf .git
```

SSH:

```bash
git clone --depth 1 git@gitflic.ru:cutticat-npm/template.git . && rm -rf .git
```

### Named directory

```bash
git clone --depth 1 https://gitflic.ru/project/cutticat-npm/template.git my-package
cd my-package && rm -rf .git
```

### GitFlic UI

Create a new project **from template** on GitFlic (not a fork).

### Connect your repository

After you customize the template, create an empty project `cutticat-npm/<package-name>` on
[GitFlic](https://gitflic.ru/team/cutticat-npm) and push:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin git@gitflic.ru:cutticat-npm/<package-name>.git
git push -u origin main
```

## 1. Identity

Update [`package.json`](../package.json):

| Field | Action |
| :---: | :---: |
| `name` | `@cutticat/<package-name>` (npm scope + short name) |
| `private` | **Remove** this field (or set to `false`) before publishing |
| `version` | `1.0.0` for the first release |
| `description` | What the package does, in one line (see below) |
| `repository.url` | `https://gitflic.ru/project/cutticat-npm/<package-name>` |
| `keywords` | Relevant npm tags + `cutticat` (remove `template`) |

Start `description` with what the package does. Leave out "CuttiCat" and "library": the scope and the
registry already say that. Use the same text for the project on GitFlic and in the team catalog.

| Instead of | Write |
| --- | --- |
| CuttiCat library for working with objects | Precisely typed object utilities: pick, omit, map, deep merge |

Replace `<package-name>` and `my-package` everywhere they appear (README, `documents/STRUCTURE.md`,
JSDoc in `lib/index.ts`).

## 2. Source code

1. Delete or rewrite example files in `lib/` (`example.ts`, `index.ts`).
2. Update `tests/` to match your API.
3. Keep `lib/index.ts` as the public entry — tsdown builds from it.

### Optional: dependency on another `@cutticat/*` package

```json
"dependencies": {
  "@cutticat/types": "^1.7.2"
}
```

Install from [npmjs](https://www.npmjs.com/org/cutticat). Publish dependency packages first if this
is a new package with internal deps.

## 3. Documentation

- [README.md](../README.md) — overview, installation, API
- [documents/STRUCTURE.md](./STRUCTURE.md) — package name in title and tree
- [documents/SCRIPTS.md](./SCRIPTS.md) — optional wording tweaks

`STYLE_GUIDE.md` and `CONTRIBUTING.md` are shared across all `@cutticat/*` packages — usually no
edits needed.

## 4. CI and publish

1. Nothing to set for the npm token: the team runner mounts it into every job
   (`/run/cutticat-secrets/npm-token`), and `bin/npm-token-rotate` in the workspace renews it.
   A project-level `NPM_TOKEN` variable is only a fallback for other runners.
2. Release: bump `version` in `package.json`, commit, tag (`1.0.0` — no `v` prefix), push the tag,
   then start a pipeline on the tag (GitFlic UI or API). GitFlic does not start one on a tag push.
   The `publish` job checks that the tag matches the version and publishes to npmjs; a prerelease
   version (`1.1.0-beta.1`) goes to the `next` dist-tag.

## 5. Verify locally

```bash
pnpm install
pnpm run lint
pnpm run test
pnpm run build
```

## 6. Team catalog

Add the new package to
[cutticat-npm/README.md](https://gitflic.ru/project/cutticat-npm/cutticat-npm) on GitFlic when it is
public on npm.
