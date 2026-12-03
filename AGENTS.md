# AGENTS.md — working on `opencode-shared`

Shared GUI code for the OpenCode plugins. Read `README.md` for the product
surface.

## Hard rules

- **Only UI code that at least two plugins use.** Data access, copy tables,
  domain formatting and chart/gauge SVGs stay in the plugin.
- **Styles live in `.scss` files, imported with the Vite `?inline` suffix**
  (`import chipCss from "./chip.scss?inline"`), still exported as strings
  (`SHARED_CSS`) so the plugin bundle stays a single CJS file. `?inline` is
  resolved at build time inside this repo's own Vite build (`vite build` →
  `dist/gui/index.js`, lib mode, one entry): the published `dist/` stays pure
  JS, no `.scss` or separate CSS chunk ever reaches a consuming plugin. Prefix
  every class with `os-`. (Migrated 2026-11-18 from CSS-as-template-string;
  see `opencode-tools`' CSS-migration plan.)
- **Only tokens that exist** in `packages/ui/src/styles/tokens/theme.css` of the
  OpenCode app. Status colors use `--v2-state-{fg,bg,border}-*`.
- **Keep `solid-js` and `@opencode/plugin` external** in the build; they are
  the app's instances.
- **`dist/` is committed.** Plugins install this repo as a git dependency and
  must not need a build toolchain.
- **No user-facing strings.** Components take translated props (`label`,
  `title`, `hint`); translation tables live in the plugins.

## Build / test

```bash
npm install --legacy-peer-deps
npm run typecheck
npm test
npm run build
```

## Consuming repos

`opencode-memory`, `opencode-notes`, `opencode-plans` and `opencode-stats`
depend on `opencode-shared` pinned by commit. The parent
`opencode-tools` vendors this repo as the `shared/` submodule and its
`setup.sh` runs `npm link` so the plugins use the working tree.

Three-level commit protocol. Every repo works on a branch, never on `main`:
`git switch -c <type>/<slug>` from an up-to-date `main`, commit there, and merge
only after the user approves (`git merge --no-ff`). Delete the branch once it is
merged (local and `origin`) — no dead branches.

1. Branch + commits here (tag when the API changes); merge/push `main` on approval.
2. Bump the SHA in each affected plugin on its branch; approval → merge/push,
   delete the branch.
3. Bump the `shared/` pointer in `opencode-tools` on its branch, re-pointing at
   this repo's new `main` tip; merge/push the parent last.
