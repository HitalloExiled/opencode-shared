/**
 * Scroll navigation for Psychoscript GUIs (opencode-shared kit).
 *
 * Pure math and a pure chunked-growth controller: a scrollable container
 * (`scrollY` + `onScroll`) feeds the normalized fraction (`event.fy`) to the
 * controller, which grows the visible window near the bottom; the caller
 * repaints on `true`. Keyboard page scrolling reuses `scrollStep`. Pure: the
 * controller holds no nodes and no runtime.
 */
/** One page of keyboard scrolling, keeping a line of overlap. */
export declare function scrollStep(clientHeight: number): number;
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
export declare function createChunkScroll(options?: ChunkScrollOptions): ChunkScroll;
