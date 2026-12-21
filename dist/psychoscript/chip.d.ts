/**
 * Status chips for Psychoscript GUIs (opencode-shared kit): one pill shape
 * with the app's state tones. Labels arrive translated — the plugin owns the
 * copy tables.
 */
export type ChipTone = "neutral" | "info" | "success" | "warning" | "danger";
export declare function statusChip(props: {
    label: string;
    tone?: ChipTone;
}): any;
