# opencode-shared

Shared SolidJS GUI kit for the OpenCode plugin side panels
(`opencode-memory`, `opencode-notes`, `opencode-plans`, `opencode-stats`).

Package: `opencode-shared`, entries `opencode-shared/gui` (Solid, ESM) and
`opencode-shared/gui-psychoscript` (CommonJS kit for the window GUIs).

## What lives here

| Module | Exports |
|---|---|
| `gui/scroll` | `createScrollNav`, `ScrollNav`, `scrollStep` |
| `gui/states` | `EmptyState`, `ErrorBanner`, `LoadingRow`, `EndMarker` |
| `gui/chip` | `StatusChip` (`neutral`, `info`, `success`, `warning`, `danger`) |
| `gui/date-input` | `DateInput` (native date field, `os-date`) |
| `gui/date-value` | `formatDateValue`, `parseDateValue` (local `aaaa-mm-dd`) |
| `gui/i18n` | `createI18n`, `supportedLocale`, `useLocale`/`useT` factory, `intlTag`, `formatNumber`, `formatDate` |
| `gui/panel` | `registerSidePanel`, `createPanelTab`, `panelText` |
| `gui` | `SHARED_CSS` with every style the components need |

## Psychoscript kit (`./gui-psychoscript`)

The plugins' window GUIs are Psychoscript (CommonJS), not Solid/DOM. The
`src/psychoscript/` kit ports the reusable surface to that shape and builds to
`dist/psychoscript/` (CJS, committed, with a nested `type: commonjs` marker
because this package is `type: module`):

| Module | Exports |
|---|---|
| `psychoscript/multi-select` | `createMultiSelect` — the popover content paints its own opaque surface (the transparent-popover fix lives here) |
| `psychoscript/states` | `emptyState`, `errorBanner`, `loadingRow`, `endMarker`, `rpcErrorMessage` |
| `psychoscript/chip` | `statusChip` |
| `psychoscript/scroll` | `scrollStep`, `createChunkScroll` |
| `psychoscript/i18n` | `supportedLocale`, `intlTag`, `interpolate`, `formatNumber`, `formatDate` |

All labels arrive translated — the plugin owns the copy tables. The desktop
GUI VM resolves only host modules and relative paths (no npm resolution), so
a plugin consumes this kit by bundling it at build time (esbuild, with
`@opencode/*` external), never by a bare `require` at runtime.

## Rules

- Styles are authored as `.scss` files, imported with the Vite `?inline`
  suffix and still exported as strings (`SHARED_CSS`): the app loads a single
  CJS bundle per plugin, and `?inline` is resolved inside this repo's own
  build, so the published `dist/` stays pure JS. Classes use the `os-` prefix.
- `solid-js`, `solid-js/web` and `@opencode/plugin` are peer dependencies and
  externals: the consuming plugin shares the app's instances.
- Colors and metrics come from the app tokens (`--v2-*`). No hardcoded palette.

## Build

```bash
npm install --legacy-peer-deps
npm run typecheck
npm test
npm run build     # dist/gui (Solid ESM) + dist/psychoscript (CJS kit)
npm run dev       # rebuild on change (for the linked local setup)
```

`dist/` is committed: plugins consume this package through a git dependency, so
an install must not need a build toolchain.

## Consuming it

```json
"dependencies": {
  "opencode-shared": "github:HitalloExiled/opencode-shared#<sha>"
}
```

Local development (opencode-tools `setup.sh` does this):

```bash
# in this repo
npm link
# in each plugin
npm link opencode-shared
```

Then edit `src/`, run `npm run build` (or `npm run dev`), and rebuild the
plugin's GUI (`npm run gui:build`).
