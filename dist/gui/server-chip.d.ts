/**
 * Server identity chip: which server a panel loaded on, and where its data
 * comes from. It merges the app-side `ServerRef` (name/url/flags) with the
 * server-process block a plugin reports from its status RPC
 * (pid/hostname/version/dbPath). Every field is optional, so a chip degrades
 * to whatever is known instead of failing.
 */
import type { Accessor } from "solid-js";
import type { ServerRef } from "@opencode/plugin/gui";
import { type ChipTone } from "./chip";
import { type ServerBlock, type ServerIdentity } from "./server-identity";
export type ServerChipProps = {
    identity: ServerIdentity | undefined;
    /** Translated label used when the identity has no name and no url. */
    fallback?: string | undefined;
    /** Translated tooltip override; defaults to the technical field dump. */
    title?: string | undefined;
    tone?: ChipTone | undefined;
    class?: string | undefined;
};
export declare function ServerChip(props: ServerChipProps): import("solid-js").JSX.Element;
/**
 * Resolves the identity of the server a surface is mounted on. Merges the
 * app-side `ServerRef` with the plugin's server-process block. When the block
 * is not available yet, it falls back to `server.info()` once per server id,
 * so the chip fills in without waiting on the plugin's status RPC.
 */
export declare function useServerIdentity(server: Accessor<ServerRef | undefined>, block: Accessor<ServerBlock | undefined>): Accessor<ServerIdentity | undefined>;
