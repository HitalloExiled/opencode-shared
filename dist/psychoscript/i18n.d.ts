/**
 * Localization helpers for Psychoscript GUIs (opencode-shared kit).
 *
 * EN-US is the source table and the fallback; PT-BR is the full table. The
 * plugin's catalog stays the source of truth (`I18n.T`); these helpers map a
 * locale tag, interpolate `{0}`-style arguments and format numbers/dates for
 * the active tag. Pure: no runtime, no UI.
 */
export type SupportedLocale = "en-us" | "pt-br";
export type Bundle = Record<string, string>;
export type Translate = (key: string, ...args: unknown[]) => string;
/** Maps any OpenCode locale tag to the two supported bundles. */
export declare function supportedLocale(raw?: string): SupportedLocale;
/** The BCP 47 tag for Intl formatters. */
export declare function intlTag(locale: SupportedLocale): string;
/**
 * Replaces `{0}`, `{1}`… with the arguments. A key missing from the active
 * table falls back to the first string argument (a raw value), then to the key
 * itself, so the UI never renders an empty string.
 */
export declare function interpolate(template: string, args: readonly unknown[]): string;
export declare function formatNumber(value: number, tag: string, options?: Intl.NumberFormatOptions): string;
export declare function formatDate(value: number | Date, tag: string, options?: Intl.DateTimeFormatOptions): string;
