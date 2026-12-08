/**
 * Server selection helpers for the global surfaces: pure and free of Solid
 * and of the plugin runtime, so the logic is unit-testable on its own.
 */

/** The host portion of a URL, or undefined when it is absent or malformed. */
export function hostOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

/**
 * Picks the server id a screen loads: the stored choice while it is still
 * listed, else the session's server, else the builtin server. A screen always
 * resolves to one origin (or none while the app lists nothing).
 */
export function resolveSelection(
  storedID: string | undefined,
  sessionServerID: string | undefined,
  listedIDs: readonly string[],
  builtinID: string | undefined,
): string | undefined {
  if (storedID && listedIDs.includes(storedID)) return storedID;
  if (sessionServerID && listedIDs.includes(sessionServerID)) return sessionServerID;
  return builtinID;
}