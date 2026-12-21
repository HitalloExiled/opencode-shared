/**
 * Status chips for Psychoscript GUIs (opencode-shared kit): one pill shape
 * with the app's state tones. Labels arrive translated — the plugin owns the
 * copy tables.
 */

declare function require(id: string): any;

export type ChipTone = "neutral" | "info" | "success" | "warning" | "danger";

export function statusChip(props: { label: string; tone?: ChipTone }) {
  const ui = require("@opencode/ui");
  return ui.pill({ text: props.label, tone: props.tone ?? "neutral" });
}