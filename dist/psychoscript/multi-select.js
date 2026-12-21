"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMultiSelect = createMultiSelect;
const ui = require("@opencode/ui");
function createMultiSelect(deps) {
    const { ctx, id, label, clearLabel, sig, items, selected, onToggle, onClear } = deps;
    const Popover = ctx.GetService("Popover");
    const popoverId = `os-ms-${id}`;
    const triggerKey = `os-ms-trigger-${id}`;
    // Registered once: dynamic renders read the closure, memoized on the
    // signal's version so toggles repaint the open popover.
    ctx.AddPopover({
        id: popoverId,
        title: label,
        width: 320,
        render: (view) => view.Memo(`os-ms-body-${id}`, sig.Version(), () => {
            const sel = selected();
            const rows = items().map((item) => ui.row({ key: `os-ms-row-${item.id}`, w: "full", gap: 8, align: "center" }, [
                item.color ? ui.box({ w: 8, h: 8, radius: 4, fill: item.color }) : null,
                ui.checkbox({
                    key: `os-ms-check-${item.id}`,
                    text: item.text,
                    description: item.description,
                    checked: sel.includes(item.id),
                    onChange: (event) => onToggle(item.id, Boolean(event && event.checked)),
                }),
            ]));
            // The popover shell does not paint a background: the content does.
            return ui.col({
                w: "full",
                gap: 6,
                pad: 8,
                fill: "surface-1",
                border: "border-weak",
                radius: 8,
                shadow: "floating",
            }, [
                ...rows,
                ui.button({
                    key: `os-ms-clear-${id}`,
                    text: clearLabel,
                    variant: "ghost-muted",
                    size: "small",
                    onPress: view.Handler(() => {
                        onClear();
                        Popover.Close();
                    }),
                }),
            ]);
        }),
    });
    return {
        trigger(view) {
            const n = selected().length;
            return ui.button({
                key: triggerKey,
                text: n > 0 ? `${label} (${n})` : label,
                variant: "ghost-muted",
                size: "small",
                onPress: view.Handler(() => Popover.Toggle({ id: popoverId, anchorKey: triggerKey, triggerKey })),
            });
        },
    };
}
