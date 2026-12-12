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
import type { ServerRef } from "@opencode/plugin/gui";
export declare const DIRECTORY_BROWSER_CSS: string;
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
export declare function DirectoryBrowser(props: DirectoryBrowserProps): import("solid-js").JSX.Element;
