/**
 * Server-aware directory browser: the plugin answer to OpenCode's in-app
 * directory picker, laid out like the app's "Open project" dialog: a header
 * with the server identity and a close button, a folder search (typed absolute
 * paths select directly), recent-project chips with a "more projects" toggle,
 * a bordered breadcrumb bar, an expandable folder tree and a right-aligned
 * footer. Folders are listed through the server's own file API (`file.list` /
 * `file.find`) and recents through `project.list`, so it works for projects on
 * any server — local, remote or sandbox — instead of the local OS browser.
 *
 * The component is dialog-ready (surface chrome + pointer-events) and takes
 * every visible label as a translated prop: no user-facing strings live here.
 */

import { createEffect, createMemo, createSignal, For, Show, onCleanup, onMount } from "solid-js";
import type { JSX } from "solid-js";
import { usePlugin } from "@opencode/plugin/gui";
import type { ServerRef } from "@opencode/plugin/gui";
import { hostOf } from "./server-identity";
import { ErrorBanner, LoadingRow, rpcErrorMessage } from "./states";
import directoryBrowserCss from "./directory-browser.scss?inline";

export const DIRECTORY_BROWSER_CSS = directoryBrowserCss;

type Folder = { name: string; path: string };

type NodeState = { loading: boolean; children: Folder[] };

/** Translated labels; the plugin owns the tables. */
export type DirectoryBrowserLabels = {
  /** aria-label of the recent chips row. */
  recent: string;
  /** aria-label of the folder tree. */
  folders: string;
  /** aria-label of the breadcrumb bar. */
  location: string;
  /** Search field placeholder. */
  searchPlaceholder: string;
  /** Search field accessible name. */
  search: string;
  /** Shown when the open directory has no subfolders. */
  empty: string;
  /** Shown when the search returns nothing. */
  emptySearch: string;
  /** Loading row label. */
  loading: string;
  /** Choose the directory currently open. */
  select: string;
  /** Dismiss without choosing. */
  cancel: string;
  /** Prefix row of a typed absolute path result. */
  usePath: string;
  /** aria-label of the close button. */
  close: string;
  /** aria-label of the expand/collapse chevron. */
  expand: string;
};

export type DirectoryBrowserProps = {
  server: ServerRef;
  /** Dialog heading. */
  title: string;
  /** Optional explanatory line under the heading. */
  hint?: string | undefined;
  /** Directory to open in; "/" when unknown. */
  start?: string | undefined;
  labels: DirectoryBrowserLabels;
  /** When provided, a "more projects" chip reveals this extra content. */
  moreLabel?: string | undefined;
  /** Receives the open directory so the extra content can mark it. */
  renderMore?: ((current: string) => JSX.Element) | undefined;
  /** Formats the current directory for the live region. */
  formatSelected?: ((path: string) => string) | undefined;
  /** External failure (e.g. the confirm action) shown in the banner slot. */
  error?: string | undefined;
  /** Disables the primary action while it runs. */
  busy?: boolean | undefined;
  /** Runs with the chosen absolute directory. */
  onSelect: (directory: string) => void;
  /** Runs when the user cancels. */
  onCancel: () => void;
};

/** Collapses "." and ".." and duplicate slashes; keeps a leading "/". */
function canonicalPath(path: string): string {
  const root = path.startsWith("/") ? "/" : "";
  const out: string[] = [];
  for (const part of path.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") {
      out.pop();
      continue;
    }
    out.push(part);
  }
  return root + out.join("/");
}

/** Resolves a location-relative entry path against the listing root. */
function joinPath(base: string, rel: string): string {
  if (rel.startsWith("/")) return canonicalPath(rel);
  return canonicalPath(`${base}/${rel}`);
}

function baseName(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  const index = trimmed.lastIndexOf("/");
  return index < 0 ? trimmed : trimmed.slice(index + 1);
}

/** Directory entries arrive with a trailing slash; normalize before comparing. */
function entryName(raw: string): string {
  return raw.replace(/\/+$/, "");
}

function isAbsoluteInput(value: string): boolean {
  return value.startsWith("/");
}

export function DirectoryBrowser(props: DirectoryBrowserProps) {
  const ctx = usePlugin();
  const [current, setCurrent] = createSignal(canonicalPath(props.start ?? "/"));
  const [folders, setFolders] = createSignal<Folder[]>([]);
  const [recent, setRecent] = createSignal<Folder[]>([]);
  const [loading, setLoading] = createSignal(true);
  const [error, setError] = createSignal<string | null>(null);
  const [query, setQuery] = createSignal("");
  const [results, setResults] = createSignal<Folder[]>([]);
  const [searching, setSearching] = createSignal(false);
  const [expanded, setExpanded] = createSignal<Map<string, NodeState>>(new Map());
  const [showMore, setShowMore] = createSignal(false);
  let shell: HTMLDivElement | undefined;

  // Dialog convention: the search field takes focus once mounted (it is the
  // primary control; the close button is only the fallback).
  onMount(() => {
    queueMicrotask(() => {
      const input = shell?.querySelector<HTMLInputElement>("input");
      if (input) {
        input.focus();
        return;
      }
      shell?.querySelector<HTMLElement>("button")?.focus();
    });
  });

  // Recent projects as quick-pick chips, de-duplicated by directory.
  createEffect(() => {
    void props.server.client
      .project
      .list()
      .then((list) => {
        const seen = new Set<string>();
        const items: Folder[] = [];
        for (const project of list ?? []) {
          if (seen.has(project.canonical)) continue;
          seen.add(project.canonical);
          items.push({
            name: project.name?.trim() || baseName(project.canonical) || project.canonical,
            path: project.canonical,
          });
        }
        setRecent(items.slice(0, 4));
      })
      .catch(() => setRecent([]));
  });

  // List the open directory's direct subfolders through the server.
  createEffect(() => {
    const dir = current();
    setLoading(true);
    setError(null);
    setQuery("");
    void props.server.client
      .file
      .list({ location: { directory: dir } })
      .then((result) => {
        const root = result.location?.directory || dir;
        const dirs = result.data
          .filter((entry) => entry.type === "directory")
          .map((entry) => ({ entry, absolute: joinPath(root, entry.path) }))
          // Direct children only: one segment after the trailing slash.
          .filter(({ entry }) => {
            const name = entryName(entry.path);
            return name && name !== "." && !name.startsWith("..") && !name.includes("/");
          })
          .map(({ entry, absolute }) => ({ name: entryName(entry.path) || baseName(absolute), path: absolute }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setFolders(dirs);
        setExpanded(new Map());
      })
      .catch((cause: unknown) => {
        setFolders([]);
        setError(rpcErrorMessage(cause));
      })
      .finally(() => setLoading(false));
  });

  // Folder search (fuzzy, server-side), debounced; absolute paths select directly.
  createEffect(() => {
    const needle = query().trim();
    if (!needle) {
      setResults([]);
      setSearching(false);
      return;
    }
    if (isAbsoluteInput(needle)) {
      setResults([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    const timer = setTimeout(() => {
      void props.server.client
        .file
        .find({ location: { directory: current() }, query: needle, type: "directory", limit: 30 })
        .then((result) => {
          const root = result.location?.directory || current();
          setResults(
            result.data
              .map((entry) => ({ entry, absolute: joinPath(root, entry.path) }))
              .filter(({ entry }) => {
                const name = entryName(entry.path);
                return name && name !== "." && !name.startsWith("..");
              })
              .map(({ entry, absolute }) => ({ name: entryName(entry.path) || baseName(absolute), path: absolute })),
          );
        })
        .catch(() => setResults([]))
        .finally(() => setSearching(false));
    }, 200);
    onCleanup(() => clearTimeout(timer));
  });

  // Expand/collapse a tree node, loading its children lazily.
  const toggleNode = (folder: Folder) => {
    const next = new Map(expanded());
    const state = next.get(folder.path);
    if (state && !state.loading) {
      if (state.children.length || next.delete(folder.path)) {
        // Collapse when closed or already loaded.
        if (!state.children.length) setExpanded(next);
        return;
      }
      next.set(folder.path, state);
      setExpanded(next);
      return;
    }
    next.set(folder.path, { loading: true, children: [] });
    setExpanded(next);
    void props.server.client
      .file
      .list({ location: { directory: folder.path } })
      .then((result) => {
        const root = result.location?.directory || folder.path;
        const kids = result.data
          .filter((entry) => entry.type === "directory")
          .map((entry) => ({ entry, absolute: joinPath(root, entry.path) }))
          .filter(({ entry }) => {
            const name = entryName(entry.path);
            return name && name !== "." && !name.startsWith("..") && !name.includes("/");
          })
          .map(({ entry, absolute }) => ({ name: entryName(entry.path) || baseName(absolute), path: absolute }))
          .sort((a, b) => a.name.localeCompare(b.name));
        const loaded = new Map(expanded());
        loaded.set(folder.path, { loading: false, children: kids });
        setExpanded(loaded);
      })
      .catch(() => {
        const failed = new Map(expanded());
        failed.set(folder.path, { loading: false, children: [] });
        setExpanded(failed);
      });
  };

  const crumbs = createMemo(() => {
    const path = current();
    if (path === "/") return [];
    const out: Folder[] = [];
    let acc = "";
    for (const part of path.split("/").filter(Boolean)) {
      acc = `${acc}/${part}`;
      out.push({ name: part, path: canonicalPath(acc) });
    }
    // Long trails keep the root, an ellipsis and the tail (like the app dialog).
    if (out.length <= 4) return out;
    return [{ name: "/", path: "/" }, ...out.slice(-2)];
  });

  const submitQuery = () => {
    const needle = query().trim();
    if (!needle) return;
    if (isAbsoluteInput(needle)) {
      props.onSelect(canonicalPath(needle));
      return;
    }
    const first = results()[0];
    if (first) setCurrent(first.path);
  };

  const openFolder = (folder: Folder) => setCurrent(folder.path);

  // Arrow keys move focus between the row buttons of the list (tree or search
  // results); the chevrons stay out of the cycle so rows keep one focus stop.
  const onListKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return;
    const rows = Array.from(shell?.querySelectorAll<HTMLElement>(".os-directory-browser-list .os-directory-browser-row") ?? []);
    if (rows.length === 0) return;
    const focused = document.activeElement as HTMLElement | null;
    const index = rows.indexOf(focused ?? rows[0]!);
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = rows.length - 1;
    else if (event.key === "ArrowDown") next = index < 0 ? 0 : Math.min(index + 1, rows.length - 1);
    else next = index < 0 ? rows.length - 1 : Math.max(index - 1, 0);
    event.preventDefault();
    rows[next]!.focus();
  };

  const searchMode = createMemo(() => query().trim().length > 0);

  // Flatten the expanded tree into indented rows for rendering.
  const treeRows = createMemo(() => {
    const rows: Array<{ folder: Folder; depth: number; open: boolean }> = [];
    const walk = (items: Folder[], depth: number) => {
      for (const folder of items) {
        const state = expanded().get(folder.path);
        rows.push({ folder, depth, open: !!state && !state.loading && state.children.length > 0 });
        if (state && !state.loading) walk(state.children, depth + 1);
      }
    };
    walk(folders(), 0);
    return rows;
  });

  return (
    <>
      <style>{DIRECTORY_BROWSER_CSS}</style>
      <div class="os-directory-browser" ref={shell}>
        <div class="os-directory-browser-head">
          <h2 class="os-directory-browser-title">{props.title}</h2>
          <span class="os-directory-browser-server">
            <ctx.ui.Icon name="server" size="small" />
            {hostOf(props.server.url) ?? props.server.name}
          </span>
          <ctx.ui.IconButton icon="close" label={props.labels.close} onClick={props.onCancel} />
        </div>

        <Show when={props.hint}>
          <p class="os-directory-browser-hint">{props.hint}</p>
        </Show>

        <div class="os-directory-browser-search">
          <ctx.ui.Icon name="magnifying-glass" size="small" class="os-directory-browser-search-icon" />
          <ctx.ui.TextInput
            value={query()}
            onInput={(value) => setQuery(value)}
            onSubmit={submitQuery}
            label={props.labels.search}
            placeholder={props.labels.searchPlaceholder}
          />
        </div>

        <div class="os-directory-browser-chips" aria-label={props.labels.recent}>
          <For each={recent()}>
            {(project) => (
              <button
                type="button"
                classList={{
                  "os-directory-browser-chip": true,
                  "is-current": current() === project.path,
                }}
                onClick={() => openFolder(project)}
              >
                <ctx.ui.Icon name={current() === project.path ? "check" : "folder"} size="small" />
                <span class="os-directory-browser-chip-name">{project.name}</span>
              </button>
            )}
          </For>
          <Show when={props.moreLabel && props.renderMore}>
            <button
              type="button"
              class="os-directory-browser-chip"
              aria-expanded={showMore()}
              onClick={() => setShowMore((value) => !value)}
            >
              {props.moreLabel}
            </button>
          </Show>
        </div>

        <Show when={showMore() && props.renderMore}>
          <div class="os-directory-browser-more">{props.renderMore?.(current())}</div>
        </Show>

        <nav class="os-directory-browser-crumbs" aria-label={props.labels.location}>
          <Show when={crumbs().length > 0}>
            <For each={crumbs()}>
              {(crumb, index) => (
                <>
                  <Show when={index() > 0}>
                    <ctx.ui.Icon name="chevron-right" size="small" class="os-directory-browser-crumb-sep" />
                  </Show>
                  <button
                    type="button"
                    class="os-directory-browser-crumb"
                    aria-current={index() === crumbs().length - 1 ? "location" : undefined}
                    onClick={() => setCurrent(crumb.path)}
                  >
                    <Show when={index() === crumbs().length - 1 && crumb.path !== "/"}>
                      <ctx.ui.Icon name="folder" size="small" />
                    </Show>
                    {crumb.name}
                  </button>
                </>
              )}
            </For>
          </Show>
        </nav>

        <div
          class="os-directory-browser-list"
          aria-label={props.labels.folders}
          onKeyDown={onListKeyDown}
        >
          <Show when={searchMode()}>
            <Show when={isAbsoluteInput(query().trim())}>
              <button
                type="button"
                class="os-directory-browser-row"
                onClick={() => props.onSelect(canonicalPath(query().trim()))}
              >
                <ctx.ui.Icon name="folder" size="small" />
                <span class="os-directory-browser-row-name">
                  {props.labels.usePath}: {query().trim()}
                </span>
              </button>
            </Show>
            <Show when={!isAbsoluteInput(query().trim())}>
              <Show when={searching()}>
                <LoadingRow label={props.labels.loading} />
              </Show>
              <Show when={!searching() && results().length === 0}>
                <span class="os-directory-browser-empty">{props.labels.emptySearch}</span>
              </Show>
              <For each={results()}>
                {(folder) => (
                  <button type="button" class="os-directory-browser-row" onClick={() => openFolder(folder)}>
                    <ctx.ui.Icon name="folder" size="small" />
                    <span class="os-directory-browser-row-name">{folder.path}</span>
                  </button>
                )}
              </For>
            </Show>
          </Show>

          <Show when={!searchMode()}>
            <Show when={loading()}>
              <LoadingRow label={props.labels.loading} />
            </Show>
            <Show when={!loading() && !error() && folders().length === 0}>
              <span class="os-directory-browser-empty">{props.labels.empty}</span>
            </Show>
            <For each={treeRows()}>
              {(row) => (
                <div class="os-directory-browser-tree-row" style={{ "padding-left": `${row.depth * 14}px` }}>
                  <ctx.ui.IconButton
                    icon="chevron-right"
                    label={props.labels.expand}
                    pressed={row.open}
                    busy={!!expanded().get(row.folder.path)?.loading}
                    class={row.open ? "is-open" : undefined}
                    onClick={() => toggleNode(row.folder)}
                  />
                  <button type="button" class="os-directory-browser-row" onClick={() => openFolder(row.folder)}>
                    <ctx.ui.Icon name="folder" size="small" />
                    <span class="os-directory-browser-row-name">{row.folder.name}</span>
                  </button>
                </div>
              )}
            </For>
          </Show>
        </div>

        <Show when={error() || props.error}>
          <ErrorBanner message={(error() ?? props.error)!} />
        </Show>

        <div class="os-directory-browser-actions">
          <ctx.ui.Button size="small" variant="ghost" onClick={props.onCancel} disabled={props.busy}>
            {props.labels.cancel}
          </ctx.ui.Button>
          <ctx.ui.Button
            size="small"
            variant="contrast"
            busy={props.busy}
            onClick={() => props.onSelect(current())}
          >
            {props.labels.select}
          </ctx.ui.Button>
        </div>

        {/* Live region: announces the directory that would be chosen. */}
        <div class="os-directory-browser-live" role="status">
          {props.formatSelected ? props.formatSelected(current()) : current()}
        </div>
      </div>
    </>
  );
}