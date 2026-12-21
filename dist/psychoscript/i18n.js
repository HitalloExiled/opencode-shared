"use strict";
/**
 * Localization helpers for Psychoscript GUIs (opencode-shared kit).
 *
 * EN-US is the source table and the fallback; PT-BR is the full table. The
 * plugin's catalog stays the source of truth (`I18n.T`); these helpers map a
 * locale tag, interpolate `{0}`-style arguments and format numbers/dates for
 * the active tag. Pure: no runtime, no UI.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.supportedLocale = supportedLocale;
exports.intlTag = intlTag;
exports.interpolate = interpolate;
exports.formatNumber = formatNumber;
exports.formatDate = formatDate;
/** Maps any OpenCode locale tag to the two supported bundles. */
function supportedLocale(raw) {
    const tag = (raw ?? "").trim().toLowerCase().replace(/[-_]/g, "");
    return tag.startsWith("pt") ? "pt-br" : "en-us";
}
/** The BCP 47 tag for Intl formatters. */
function intlTag(locale) {
    return locale === "pt-br" ? "pt-BR" : "en-US";
}
/**
 * Replaces `{0}`, `{1}`… with the arguments. A key missing from the active
 * table falls back to the first string argument (a raw value), then to the key
 * itself, so the UI never renders an empty string.
 */
function interpolate(template, args) {
    return template.replace(/\{(\d+)\}/g, (_, index) => String(args[Number(index)] ?? ""));
}
function formatNumber(value, tag, options) {
    return new Intl.NumberFormat(tag, options).format(value);
}
function formatDate(value, tag, options) {
    return new Intl.DateTimeFormat(tag, options).format(value);
}
