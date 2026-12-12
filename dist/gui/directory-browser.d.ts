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
import type { JSX } from "solid-js";
import type { ServerRef } from "@opencode/plugin/gui";
export declare const DIRECTORY_BROWSER_CSS: string;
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
export declare function DirectoryBrowser(props: DirectoryBrowserProps): JSX.Element;
