/**
 * Overlay shell for the global surfaces (Products, Plans, Notes): a fixed scrim
 * that covers the whole viewport and dims the sidebar area, with the modal
 * filling the main column — from the sidebar's right edge to the window edge,
 * full height — like a chat view with no panels open. The scrim closes the
 * overlay on click; the modal stops propagation so inner clicks stay inside.
 *
 * Owns the sidebar measurement (the scrim's padding-left tracks the docked
 * sidebar's live width, so the modal keeps hugging the sidebar's right edge on
 * resize/collapse) and the Escape/Tab/focus/overflow handling. It is ours, not
 * `ctx.ui.Dialog`: Esc and focus are handled here. No user-facing strings — the
 * translated labels arrive as props.
 */
import type { JSX } from "solid-js";
export declare const OVERLAY_MODAL_CSS: string;
export type OverlayModalProps = {
    /** Accessible name for the dialog; the component owns no copy. */
    ariaLabel: string;
    /** Label for the close button; the component owns no copy. */
    closeLabel: string;
    /** Closes the overlay — scrim click, close button, or Escape. */
    onClose: () => void;
    /** The head's left side (e.g. the server selector). */
    header?: JSX.Element | undefined;
    /** The overlay body. */
    children: JSX.Element;
};
export declare function OverlayModal(props: OverlayModalProps): JSX.Element;
