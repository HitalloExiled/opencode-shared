/**
 * Server selector for global surfaces: which server's data a screen loads.
 * Panels bind to their session's server and never use this; global screens
 * (overlays) use it to pick among the servers the app lists. The selection
 * persists per screen key and falls back to the current session's server,
 * then the builtin server, so the screen always has a single origin.
 *
 * Persistence is window-local (`ctx.storage.memory`, no schema): it survives
 * plugin reloads but not an app restart, and after a restart the selection
 * falls back to the session server. It also keeps `effect` out of the GUI
 * bundle — its Scheduler references Node globals (`setImmediate`) that crash
 * a browser bundle (see plugins/plans/test/gui-node-globals.test.ts).
 */
import type { Accessor } from "solid-js";
import type { ServerRef } from "@opencode/plugin/gui";
export declare const SERVER_SELECT_CSS: string;
export type ServerSelection = {
    /** The servers the app lists, with live refs. */
    servers: Accessor<readonly ServerRef[]>;
    /** The selected server's ref, or undefined while nothing resolves. */
    server: Accessor<ServerRef | undefined>;
    /** The selected server's id. */
    selectedID: Accessor<string | undefined>;
    /** Persists the user's choice for this screen. */
    select: (id: string) => void;
};
export declare function useServerSelection(screenKey: string): ServerSelection;
export type ServerSelectProps = {
    /** Translated control label (aria-label); the component owns no copy. */
    label: string;
    selection: ServerSelection;
    /** Translated fallback for a server without name and url. */
    fallback?: string | undefined;
    class?: string | undefined;
};
export declare function ServerSelect(props: ServerSelectProps): import("solid-js").JSX.Element;
