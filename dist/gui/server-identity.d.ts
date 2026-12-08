/**
 * Server identity: the shape a server-identity chip renders, and the pure
 * helpers that label and describe it. Kept free of Solid and of the plugin
 * runtime so the logic is unit-testable on its own.
 */
/** The server-process block a plugin reports from its status RPC. */
export type ServerBlock = {
    pid?: number | undefined;
    hostname?: string | undefined;
    appVersion?: string | undefined;
    dbPath?: string | undefined;
};
/** The full identity a chip renders; every field is optional. */
export type ServerIdentity = ServerBlock & {
    name?: string | undefined;
    url?: string | undefined;
    builtin?: boolean | undefined;
    local?: boolean | undefined;
    connected?: boolean | undefined;
};
/** The host portion of a URL, or undefined when it is absent or malformed. */
export declare function hostOf(url: string | undefined): string | undefined;
/** The chip label: name, then url host, then the caller's fallback. */
export declare function serverLabel(identity: ServerIdentity, fallback?: string): string;
/** A multi-line technical dump of the known fields, for the tooltip. */
export declare function serverDump(identity: ServerIdentity): string;
/**
 * Picks the server id a screen loads: the stored choice while it is still
 * listed, else the session's server, else the builtin server. A screen always
 * resolves to one origin (or none while the app lists nothing).
 */
export declare function resolveSelection(storedID: string | undefined, sessionServerID: string | undefined, listedIDs: readonly string[], builtinID: string | undefined): string | undefined;
/** Merges an app-side `ServerRef`-like object with a server-process block. */
export declare function mergeIdentity(ref: {
    name?: string | undefined;
    url?: string | undefined;
    builtin?: boolean | undefined;
    local?: boolean | undefined;
    connected?: boolean | undefined;
} | undefined, block: ServerBlock | undefined): ServerIdentity | undefined;
