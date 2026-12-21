/**
 * Scroll navigation for Psychoscript GUIs (opencode-shared kit).
 *
 * Pure math and a pure chunked-growth controller: a scrollable container
 * (`scrollY` + `onScroll`) feeds the normalized fraction (`event.fy`) to the
 * controller, which grows the visible window near the bottom; the caller
 * repaints on `true`. Keyboard page scrolling reuses `scrollStep`. Pure: the
 * controller holds no nodes and no runtime.
 */

const MIN_STEP = 48;
const OVERLAP = 48;

/** One page of keyboard scrolling, keeping a line of overlap. */
export function scrollStep(clientHeight: number): number {
  return Math.max(MIN_STEP, clientHeight - OVERLAP);
}

export interface ChunkScrollOptions {
  /** Rows added per step at the bottom. */
  chunk?: number;
  /** Normalized fraction (0..1) past which the window grows. */
  threshold?: number;
}

export interface ChunkScroll {
  /** Rows to render for `total`; the first call primes the window. */
  visible(total: number): number;
  /** Feed the scroll fraction; true when the window grew (caller repaints). */
  onScroll(total: number, fy: number): boolean;
  /** Forget the window (a new data set). */
  reset(): void;
}

export function createChunkScroll(options: ChunkScrollOptions = {}): ChunkScroll {
  const chunk = options.chunk ?? 40;
  const threshold = options.threshold ?? 0.85;
  let shown = 0;
  return {
    visible(total: number): number {
      if (shown === 0) shown = Math.min(total, chunk);
      return shown;
    },
    onScroll(total: number, fy: number): boolean {
      if (shown === 0) shown = Math.min(total, chunk);
      if ((fy ?? 0) <= threshold || shown >= total) return false;
      shown = Math.min(total, shown + chunk);
      return true;
    },
    reset(): void {
      shown = 0;
    },
  };
}