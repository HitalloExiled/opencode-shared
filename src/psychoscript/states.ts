/**
 * Shared states for Psychoscript GUIs (opencode-shared kit): empty list,
 * inline error with an optional retry, loading row and end-of-list marker.
 * Built from app nodes with the app tokens, so they follow the user's theme.
 * All labels arrive translated — the plugin owns the copy tables.
 *
 * `ui` is required lazily inside each builder so the module stays importable
 * in tests (the host module only exists inside the GUI runtime).
 */

declare function require(id: string): any;

/**
 * RPC failures arrive as plain decoded objects (`{ _tag, type, message }`)
 * instead of `Error` instances, so `String(e)` renders "[object Object]" in a
 * banner. Pull the most human-readable field instead; callers keep their own
 * i18n fallback for the degenerate shape.
 */
export function rpcErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message || String(error);
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const e = error as { message?: unknown; type?: unknown; _tag?: unknown };
    if (typeof e.message === "string" && e.message) return e.message;
    if (typeof e.type === "string" && e.type) return e.type;
    if (typeof e._tag === "string" && e._tag) return e._tag;
  }
  return String(error);
}

/** The view surface the builders need (handlers only). */
export interface StateView {
  Handler(callback: (event: any) => void): (event: any) => void;
}

export function emptyState(props: { title: string; hint?: string; icon?: string }) {
  const ui = require("@opencode/ui");
  const children: any[] = [];
  if (props.icon) children.push(ui.icon(props.icon, { size: 32, color: "text-weak" }));
  children.push(ui.text(props.title, { size: 14, weight: "medium" }));
  if (props.hint) {
    children.push(ui.text(props.hint, { size: 12, color: "text-weak", textAlign: "center" }));
  }
  return ui.col({ w: "full", gap: 6, align: "center", pad: 24 }, children);
}

export function loadingRow(label: string) {
  const ui = require("@opencode/ui");
  return ui.row(
    { gap: 8, align: "center" },
    [ui.loader({ size: 14 }), ui.text(label, { size: 13, color: "text-weak" })],
  );
}

export function errorBanner(
  view: StateView,
  props: { message: string; retryLabel?: string; onRetry?: () => void },
) {
  const ui = require("@opencode/ui");
  const children: any[] = [ui.text(props.message, { size: 13 })];
  if (props.retryLabel && props.onRetry) {
    children.push(
      ui.button({
        key: "os-error-retry",
        text: props.retryLabel,
        variant: "ghost",
        size: "small",
        onPress: view.Handler(() => props.onRetry?.()),
      }),
    );
  }
  return ui.row({ w: "full", gap: 8, align: "center" }, children);
}

export function endMarker(label: string) {
  const ui = require("@opencode/ui");
  return ui.text(label, { size: 12, color: "text-weak", textAlign: "center" });
}