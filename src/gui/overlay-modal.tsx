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

import { createSignal, onCleanup, onMount } from "solid-js";
import type { JSX } from "solid-js";
import { usePlugin } from "@opencode/plugin/gui";
import overlayModalCss from "./overlay-modal.scss?inline";

export const OVERLAY_MODAL_CSS = overlayModalCss;

/**
 * The docked sidebar's right edge, measured from the host's
 * `vertical-tabs-sidebar` element (0 when the sidebar is hidden). The width is
 * dynamic (resize, collapse), so a ResizeObserver tracks it.
 */
function useColumnLeft(): () => number {
  const [left, setLeft] = createSignal(0);
  onMount(() => {
    const aside = document.querySelector('[data-slot="vertical-tabs-sidebar"]');
    const measure = (): void => {
      setLeft(aside instanceof HTMLElement ? aside.getBoundingClientRect().width : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (aside instanceof HTMLElement) observer.observe(aside);
    window.addEventListener("resize", measure);
    onCleanup(() => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    });
  });
  return left;
}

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

export function OverlayModal(props: OverlayModalProps) {
  const ctx = usePlugin();
  const columnLeft = useColumnLeft();
  let panel: HTMLDivElement | undefined;
  let previous: Element | null = null;

  onMount(() => {
    previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus the list itself (not the shell) so Home/End/PageUp/PageDown work
    // without a click.
    const list = panel?.querySelector(".os-scroll");
    if (list instanceof HTMLElement) list.focus();
    else panel?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      props.onClose();
    };
    window.addEventListener("keydown", onKey);
    onCleanup(() => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    });
  });

  // Keep Tab inside the overlay; the panel itself takes focus first.
  const trapTab = (event: KeyboardEvent) => {
    if (event.key !== "Tab" || !panel) return;
    const focusables = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables[0];
    if (!first) {
      event.preventDefault();
      return;
    }
    const last = focusables[focusables.length - 1]!;
    const current = document.activeElement;
    if (event.shiftKey && (current === first || current === panel)) {
      event.preventDefault();
      last.focus();
      return;
    }
    if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      class="os-overlay-scrim"
      style={{ "padding-left": `${columnLeft()}px` }}
      onClick={() => props.onClose()}
    >
      <div
        ref={panel}
        class="os-overlay-modal"
        role="dialog"
        aria-modal="true"
        aria-label={props.ariaLabel}
        tabIndex={-1}
        onKeyDown={trapTab}
        onClick={(event) => event.stopPropagation()}
      >
        <div class="os-overlay-head">
          {props.header}
          <ctx.ui.IconButton icon="close" label={props.closeLabel} onClick={() => props.onClose()} />
        </div>
        <div class="os-overlay-body">{props.children}</div>
      </div>
    </div>
  );
}