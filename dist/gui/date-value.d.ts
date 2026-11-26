/**
 * The value pair of `DateInput`: the local calendar day as the `aaaa-mm-dd`
 * text a native `<input type="date">` reads and writes.
 *
 * Local on purpose — `toISOString` would shift the day for anyone west of UTC,
 * so an instant stored at 23:00 would show up as the next day.
 */
/** The field's text for an instant: local `aaaa-mm-dd`, or `""` when absent. */
export declare function formatDateValue(t: number | null | undefined): string;
/**
 * The instant at local midnight of an `aaaa-mm-dd` field value, or `undefined`
 * when the text is not a real calendar day (including `2026-02-30`).
 */
export declare function parseDateValue(value: string): number | undefined;
