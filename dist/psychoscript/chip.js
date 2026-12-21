"use strict";
/**
 * Status chips for Psychoscript GUIs (opencode-shared kit): one pill shape
 * with the app's state tones. Labels arrive translated — the plugin owns the
 * copy tables.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.statusChip = statusChip;
function statusChip(props) {
    const ui = require("@opencode/ui");
    return ui.pill({ text: props.label, tone: props.tone ?? "neutral" });
}
