"use strict";
/**
 * Shared states for Psychoscript GUIs (opencode-shared kit): empty list,
 * inline error with an optional retry, loading row and end-of-list marker.
 * Built from app nodes with the app tokens, so they follow the user's theme.
 * All labels arrive translated — the plugin owns the copy tables.
 *
 * `ui` is required lazily inside each builder so the module stays importable
 * in tests (the host module only exists inside the GUI runtime).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.rpcErrorMessage = rpcErrorMessage;
exports.emptyState = emptyState;
exports.loadingRow = loadingRow;
exports.errorBanner = errorBanner;
exports.endMarker = endMarker;
/**
 * RPC failures arrive as plain decoded objects (`{ _tag, type, message }`)
 * instead of `Error` instances, so `String(e)` renders "[object Object]" in a
 * banner. Pull the most human-readable field instead; callers keep their own
 * i18n fallback for the degenerate shape.
 */
function rpcErrorMessage(error) {
    if (error instanceof Error)
        return error.message || String(error);
    if (typeof error === "string")
        return error;
    if (error && typeof error === "object") {
        const e = error;
        if (typeof e.message === "string" && e.message)
            return e.message;
        if (typeof e.type === "string" && e.type)
            return e.type;
        if (typeof e._tag === "string" && e._tag)
            return e._tag;
    }
    return String(error);
}
function emptyState(props) {
    const ui = require("@opencode/ui");
    const children = [];
    if (props.icon)
        children.push(ui.icon(props.icon, { size: 32, color: "text-weak" }));
    children.push(ui.text(props.title, { size: 14, weight: "medium" }));
    if (props.hint) {
        children.push(ui.text(props.hint, { size: 12, color: "text-weak", textAlign: "center" }));
    }
    return ui.col({ w: "full", gap: 6, align: "center", pad: 24 }, children);
}
function loadingRow(label) {
    const ui = require("@opencode/ui");
    return ui.row({ gap: 8, align: "center" }, [ui.loader({ size: 14 }), ui.text(label, { size: 13, color: "text-weak" })]);
}
function errorBanner(view, props) {
    const ui = require("@opencode/ui");
    const children = [ui.text(props.message, { size: 13 })];
    if (props.retryLabel && props.onRetry) {
        children.push(ui.button({
            key: "os-error-retry",
            text: props.retryLabel,
            variant: "ghost",
            size: "small",
            onPress: view.Handler(() => props.onRetry?.()),
        }));
    }
    return ui.row({ w: "full", gap: 8, align: "center" }, children);
}
function endMarker(label) {
    const ui = require("@opencode/ui");
    return ui.text(label, { size: 12, color: "text-weak", textAlign: "center" });
}
