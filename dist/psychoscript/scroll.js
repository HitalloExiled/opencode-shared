"use strict";
/**
 * Scroll navigation for Psychoscript GUIs (opencode-shared kit).
 *
 * Pure math and a pure chunked-growth controller: a scrollable container
 * (`scrollY` + `onScroll`) feeds the normalized fraction (`event.fy`) to the
 * controller, which grows the visible window near the bottom; the caller
 * repaints on `true`. Keyboard page scrolling reuses `scrollStep`. Pure: the
 * controller holds no nodes and no runtime.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrollStep = scrollStep;
exports.createChunkScroll = createChunkScroll;
const MIN_STEP = 48;
const OVERLAP = 48;
/** One page of keyboard scrolling, keeping a line of overlap. */
function scrollStep(clientHeight) {
    return Math.max(MIN_STEP, clientHeight - OVERLAP);
}
function createChunkScroll(options = {}) {
    const chunk = options.chunk ?? 40;
    const threshold = options.threshold ?? 0.85;
    let shown = 0;
    return {
        visible(total) {
            if (shown === 0)
                shown = Math.min(total, chunk);
            return shown;
        },
        onScroll(total, fy) {
            if (shown === 0)
                shown = Math.min(total, chunk);
            if ((fy ?? 0) <= threshold || shown >= total)
                return false;
            shown = Math.min(total, shown + chunk);
            return true;
        },
        reset() {
            shown = 0;
        },
    };
}
