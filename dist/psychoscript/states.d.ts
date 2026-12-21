/**
 * Shared states for Psychoscript GUIs (opencode-shared kit): empty list,
 * inline error with an optional retry, loading row and end-of-list marker.
 * Built from app nodes with the app tokens, so they follow the user's theme.
 * All labels arrive translated — the plugin owns the copy tables.
 *
 * `ui` is required lazily inside each builder so the module stays importable
 * in tests (the host module only exists inside the GUI runtime).
 */
/**
 * RPC failures arrive as plain decoded objects (`{ _tag, type, message }`)
 * instead of `Error` instances, so `String(e)` renders "[object Object]" in a
 * banner. Pull the most human-readable field instead; callers keep their own
 * i18n fallback for the degenerate shape.
 */
export declare function rpcErrorMessage(error: unknown): string;
/** The view surface the builders need (handlers only). */
export interface StateView {
    Handler(callback: (event: any) => void): (event: any) => void;
}
export declare function emptyState(props: {
    title: string;
    hint?: string;
    icon?: string;
}): any;
export declare function loadingRow(label: string): any;
export declare function errorBanner(view: StateView, props: {
    message: string;
    retryLabel?: string;
    onRetry?: () => void;
}): any;
export declare function endMarker(label: string): any;
