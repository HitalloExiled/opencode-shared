/**
 * Generic multi-select control for Psychoscript GUIs (opencode-shared kit).
 *
 * A trigger button beside which a popover opens with one `ui.checkbox` per
 * item, plus a clear action. The popover content is memoized on the signal's
 * version, so every toggle re-renders it live. Selection state lives in the
 * caller's closure: `selected()` reads it, `onToggle`/`onClear` mutate it and
 * fire the signal.
 *
 * The popover shell does not paint a background, so the content paints it:
 * opaque fill + border + radius + floating shadow (the notes/plans surface
 * rule). This is the fix for the transparent-popover bug — it lives here so
 * every consumer gets it.
 *
 * Loader-safe: CommonJS (`require`/`module.exports`), the shape the desktop
 * GUI loader consumes. All labels arrive translated — the plugin owns the
 * copy tables.
 */
/** One checkbox row of the popover. */
export interface MultiSelectItem {
    id: string;
    /** Row label beside the checkbox. */
    text: string;
    /** Line under the label (e.g. the project). */
    description?: string;
    /** Identity dot before the row (e.g. participant avatar colour). */
    color?: string;
}
/** The contract surface the control needs (the app supplies the rest). */
export interface MultiSelectCtx {
    AddPopover(spec: Record<string, any>): void;
    GetService(name: string): {
        Toggle(options: Record<string, any>): void;
        Close(): void;
    };
}
export interface MultiSelectView {
    Memo(key: string, version: unknown, build: () => any): any;
    Handler(callback: (event: any) => void): (event: any) => void;
}
/** The body's signal: its version keys the popover memo. */
export interface MultiSelectSignal {
    Version(): number;
    Fire(): void;
}
export interface MultiSelectDeps {
    ctx: MultiSelectCtx;
    /** Popover id suffix and key prefix (e.g. "participants"). */
    id: string;
    /** Translated trigger label (e.g. "Participantes"). */
    label: string;
    /** Translated clear action label (e.g. "Limpar"). */
    clearLabel: string;
    sig: MultiSelectSignal;
    items: () => MultiSelectItem[];
    selected: () => string[];
    onToggle: (id: string, on: boolean) => void;
    onClear: () => void;
}
export interface MultiSelectHandle {
    /** The trigger button; pressing toggles the popover beside it. */
    trigger(view: MultiSelectView): any;
}
export declare function createMultiSelect(deps: MultiSelectDeps): MultiSelectHandle;
