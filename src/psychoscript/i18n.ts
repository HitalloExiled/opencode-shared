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
export function supportedLocale(raw?: string): SupportedLocale {
  const tag = (raw ?? "").trim().toLowerCase().replace(/[-_]/g, "");
  return tag.startsWith("pt") ? "pt-br" : "en-us";
}

/** The BCP 47 tag for Intl formatters. */
export function intlTag(locale: SupportedLocale): string {
  return locale === "pt-br" ? "pt-BR" : "en-US";
}

/**
 * Replaces `{0}`, `{1}`… with the arguments. A key missing from the active
 * table falls back to the first string argument (a raw value), then to the key
 * itself, so the UI never renders an empty string.
 */
export function interpolate(template: string, args: readonly unknown[]): string {
  return template.replace(/\{(\d+)\}/g, (_, index: string) => String(args[Number(index)] ?? ""));
}

export function formatNumber(
  value: number,
  tag: string,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(tag, options).format(value);
}

export function formatDate(
  value: number | Date,
  tag: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(tag, options).format(value);
}