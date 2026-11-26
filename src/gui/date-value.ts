/**
 * The value pair of `DateInput`: the local calendar day as the `aaaa-mm-dd`
 * text a native `<input type="date">` reads and writes.
 *
 * Local on purpose — `toISOString` would shift the day for anyone west of UTC,
 * so an instant stored at 23:00 would show up as the next day.
 */

/** The field's text for an instant: local `aaaa-mm-dd`, or `""` when absent. */
export function formatDateValue(t: number | null | undefined): string {
  if (t === null || t === undefined || !Number.isFinite(t)) return "";
  const date = new Date(t);
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** `aaaa-mm-dd` exactly; `dd/mm` and other shapes are the plugin's business. */
const DATE_VALUE_SHAPE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;

/**
 * The instant at local midnight of an `aaaa-mm-dd` field value, or `undefined`
 * when the text is not a real calendar day (including `2026-02-30`).
 */
export function parseDateValue(value: string): number | undefined {
  const match = DATE_VALUE_SHAPE.exec(value.trim());
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return undefined;
  // Noon avoids the DST-at-midnight corner where the wall clock has no 00:00.
  const noon = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (
    noon.getFullYear() !== year ||
    noon.getMonth() !== month - 1 ||
    noon.getDate() !== day
  ) {
    return undefined;
  }
  return new Date(year, month - 1, day).getTime();
}