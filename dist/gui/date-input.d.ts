/**
 * A themed date field: the browser's native `<input type="date">` with the
 * app's tokens, so it sits next to `ctx.ui.TextInput` without looking foreign.
 * The host kit has no date picker, and a plugin cannot theme a native one
 * beyond classes.
 *
 * The value is the field's own text — local `aaaa-mm-dd`, or `""` when empty —
 * so the timezone is never converted on the way in or out. Pair it with
 * `formatDateValue`/`parseDateValue` to read and write epoch milliseconds.
 * The visible label stays with the consumer, like `Ui.TextInput`: pass the
 * accessible name in `label` and render the caption and the error around it.
 */
export type DateInputProps = {
    /** Local `aaaa-mm-dd`, or `""` for an empty field. */
    value: string;
    /** Runs with the field's text on every edit. Pass it on to `value` to keep it in step. */
    onInput: (value: string) => void;
    /** The field's accessible name; it is not shown. */
    label: string;
    /** Runs with the field's text when the user presses Enter. */
    onSubmit?: (value: string) => void;
    /** Shows the field as invalid and reports `aria-invalid`. */
    invalid?: boolean;
    /** The field cannot be edited. */
    disabled?: boolean;
    /** Local `aaaa-mm-dd` lower bound for the picker. */
    min?: string;
    /** Local `aaaa-mm-dd` upper bound for the picker. */
    max?: string;
    /** The field's height: 28px, or 32px like the host's `large` TextInput. */
    size?: "normal" | "large";
    /** Takes focus when its dialog opens. */
    autofocus?: boolean;
    /** Classes of the field, for layout. */
    class?: string;
};
export declare function DateInput(props: DateInputProps): import("solid-js").JSX.Element;
export declare const DATE_INPUT_CSS: string;
