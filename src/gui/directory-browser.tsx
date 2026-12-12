/**
 * Server-aware directory browser: the plugin answer to OpenCode's in-app
 * directory picker. Folders are listed through the server's own file API
 * (`file.list`) and recent projects through `project.list`, so it works for
 * projects on any server — local, remote or sandbox — instead of the local OS
 * file browser, whose paths do not map to server projects.
 *
 * The component is dialog-ready (surface chrome + pointer-events) and takes
 * every visible label as a translated prop: no user-facing strings live here.
 */

import { createEffect, createMemo, createSignal, For, Show, onMount } from "solid-js";
import { usePlugin } from "@opencode/plugin/gui";
import type { ServerRef } from "@opencode/plugin/gui";
import { ErrorBanner, LoadingRow, rpcErrorMessage } from "./states";
import directoryBrowserCss from "./directory-browser.scss?inline";

export const DIRECTORY_BROWSER_CSS = directoryBrowserCss;

type Folder = { name: string; path: string };

/** Translated labels; the plugin owns the tables. */
export type DirectoryBrowserLabels = {
  /** Section label above the recent projects. */
  recent: string;
  /** aria-label of the folder list. */
  folders: string;
  /** aria-label of the breadcrumb trail. */
  location: string;
  /** Shown when the open directory has no subfolders. */
  empty: string;
  /** Loading row label. */
  loading: string;
  /** Choose the directory currently open. */
  select: string;
  /** Dismiss without choosing. */
  cancel: string;
};

export type DirectoryBrowserProps = {
  server: ServerRef;
  /** Dialog heading. */
  title: string;
  /** Directory to open in; "/" when unknown. */
  start?: string | undefined;
  labels: DirectoryBrowserLabels;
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

function parentPath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  const index = trimmed.lastIndexOf("/");
  return index <= 0 ? "/" : trimmed.slice(0, index);
}

function baseName(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  const index = trimmed.lastIndexOf("/");
  return index < 0 ? trimmed : trimmed.slice(index + 1);
}

export function DirectoryBrowser(props: DirectoryBrowserProps) {
  const ctx = usePlugin();
  const [current, setCurrent] = createSignal(canonicalPath(props.start ?? "/"));
  const [folders, setFolders] = createSignal<Folder[]>([]);
  const [recent, setRecent] = createSignal<Folder[]>([]);
  const [loading, setLoading] = createSignal(true);
  const [error, setError] = createSignal<string | null>(null);
  let shell: HTMLDivElement | undefined;

  // Dialog convention: the first control takes focus once the folder list lands.
  onMount(() => {
    queueMicrotask(() => {
      shell?.querySelector<HTMLElement>("button")?.focus();
    });
  });

  // Recent projects as quick picks, de-duplicated by directory.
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
        setRecent(items.slice(0, 6));
      })
      .catch(() => setRecent([]));
  });

  // List the open directory's direct subfolders through the server.
  createEffect(() => {
    const dir = current();
    setLoading(true);
    setError(null);
    void props.server.client
      .file
      .list({ location: { directory: dir } })
      .then((result) => {
        const root = result.location?.directory || dir;
        const dirs = result.data
          .filter((entry) => entry.type === "directory")
          .map((entry) => ({ entry, absolute: joinPath(root, entry.path) }))
          // Direct children only: one segment after the trailing slash the
          // server appends to directories, no "." or ".." escape.
          .filter(({ entry }) => {
            const name = entry.path.replace(/\/+$/, "");
            return name && name !== "." && !name.startsWith("..") && !name.includes("/");
          })
          .map(({ entry, absolute }) => ({
            name: entry.path.replace(/\/+$/, "") || baseName(absolute),
            path: absolute,
          }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setFolders(dirs);
      })
      .catch((cause: unknown) => {
        setFolders([]);
        setError(rpcErrorMessage(cause));
      })
      .finally(() => setLoading(false));
  });

  const crumbs = createMemo(() => {
    const path = current();
    if (path === "/") return [];
    const out: Folder[] = [];
    let acc = "";
    for (const part of path.split("/").filter(Boolean)) {
      acc = `${acc}/${part}`;
      out.push({ name: part, path: canonicalPath(acc) });
    }
    return out;
  });

  const openFolder = (folder: Folder) => setCurrent(folder.path);
  const goUp = () => setCurrent(parentPath(current()));

  return (
    <>
      <style>{DIRECTORY_BROWSER_CSS}</style>
      <div class="os-directory-browser" ref={shell}>
        <h2 class="os-directory-browser-title">{props.title}</h2>

        <Show when={recent().length > 0}>
          <div class="os-directory-browser-recent" aria-label={props.labels.recent}>
            <For each={recent()}>
              {(project) => (
                <button type="button" class="os-directory-browser-recent-item" onClick={() => props.onSelect(project.path)}>
                  <span class="os-directory-browser-recent-name">{project.name}</span>
                  <span class="os-directory-browser-recent-path">{project.path}</span>
                </button>
              )}
            </For>
          </div>
        </Show>

        <Show when={current() !== "/"}>
          <nav class="os-directory-browser-crumbs" aria-label={props.labels.location}>
            <button type="button" class="os-directory-browser-crumb" onClick={goUp} aria-label="..">
              ..
            </button>
            <For each={crumbs()}>
              {(crumb, index) => (
                <>
                  <span class="os-directory-browser-crumb-sep">/</span>
                  <button
                    type="button"
                    class="os-directory-browser-crumb"
                    aria-current={index() === crumbs().length - 1 ? "location" : undefined}
                    onClick={() => setCurrent(crumb.path)}
                  >
                    {crumb.name}
                  </button>
                </>
              )}
            </For>
          </nav>
        </Show>

        <div class="os-directory-browser-list" aria-label={props.labels.folders}>
          <Show when={loading()}>
            <LoadingRow label={props.labels.loading} />
          </Show>
          <Show when={!loading() && !error() && folders().length === 0}>
            <span class="os-directory-browser-empty">{props.labels.empty}</span>
          </Show>
          <For each={folders()}>
            {(folder) => (
              <button type="button" class="os-directory-browser-folder" onClick={() => openFolder(folder)}>
                <span class="os-directory-browser-folder-name">{folder.name}</span>
              </button>
            )}
          </For>
        </div>

        <Show when={error()}>
          <ErrorBanner message={error()!} />
        </Show>

        <div class="os-directory-browser-actions">
          <ctx.ui.Button size="small" variant="ghost" onClick={props.onCancel}>
            {props.labels.cancel}
          </ctx.ui.Button>
          <ctx.ui.Button size="small" variant="contrast" onClick={() => props.onSelect(current())}>
            {props.labels.select}
          </ctx.ui.Button>
        </div>
      </div>
    </>
  );
}