/**
 * Server identity: the shape a server-identity chip renders, and the pure
 * helpers that label and describe it. Kept free of Solid and of the plugin
 * runtime so the logic is unit-testable on its own.
 */

/** The server-process block a plugin reports from its status RPC. */
export type ServerBlock = {
  pid?: number | undefined;
  hostname?: string | undefined;
  appVersion?: string | undefined;
  dbPath?: string | undefined;
};

/** The full identity a chip renders; every field is optional. */
export type ServerIdentity = ServerBlock & {
  name?: string | undefined;
  url?: string | undefined;
  builtin?: boolean | undefined;
  local?: boolean | undefined;
  connected?: boolean | undefined;
};

/** The host portion of a URL, or undefined when it is absent or malformed. */
export function hostOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

/** The chip label: name, then url host, then the caller's fallback. */
export function serverLabel(identity: ServerIdentity, fallback?: string): string {
  return identity.name ?? hostOf(identity.url) ?? fallback ?? "";
}

/** A multi-line technical dump of the known fields, for the tooltip. */
export function serverDump(identity: ServerIdentity): string {
  const lines: string[] = [];
  if (identity.name) lines.push(identity.name);
  if (identity.url) lines.push(identity.url);
  if (identity.pid !== undefined) lines.push(`pid ${identity.pid}`);
  if (identity.hostname) lines.push(`host ${identity.hostname}`);
  if (identity.appVersion) lines.push(`version ${identity.appVersion}`);
  if (identity.dbPath) lines.push(`db ${identity.dbPath}`);
  return lines.join("\n");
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

/** Merges an app-side `ServerRef`-like object with a server-process block. */
export function mergeIdentity(
  ref: {
    name?: string | undefined;
    url?: string | undefined;
    builtin?: boolean | undefined;
    local?: boolean | undefined;
    connected?: boolean | undefined;
  } | undefined,
  block: ServerBlock | undefined,
): ServerIdentity | undefined {
  if (!ref && !block) return undefined;
  return {
    name: ref?.name,
    url: ref?.url,
    builtin: ref?.builtin,
    local: ref?.local,
    connected: ref?.connected,
    pid: block?.pid,
    hostname: block?.hostname,
    appVersion: block?.appVersion,
    dbPath: block?.dbPath,
  };
}