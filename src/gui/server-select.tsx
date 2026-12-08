/**
 * Server selector for global surfaces: which server's data a screen loads.
 * Panels bind to their session's server and never use this; global screens
 * (overlays) use it to pick among the servers the app lists. The selection
 * persists per screen key and falls back to the current session's server,
 * then the builtin server, so the screen always has a single origin.
 *
 * Persistence is window-local (`ctx.storage.memory`, no schema): it survives
 * plugin reloads but not an app restart, and after a restart the selection
 * falls back to the session server. It also keeps `effect` out of the GUI
 * bundle — its Scheduler references Node globals (`setImmediate`) that crash
 * a browser bundle (see plugins/plans/test/gui-node-globals.test.ts).
 */

import { createMemo, For } from "solid-js";
import type { Accessor } from "solid-js";
import { usePlugin } from "@opencode/plugin/gui";
import type { ServerRef } from "@opencode/plugin/gui";
import { hostOf, resolveSelection } from "./server-identity";
import selectCss from "./server-select.scss?inline";

export const SERVER_SELECT_CSS = selectCss;

type SelectionValue = { serverID: string | null };

export type ServerSelection = {
  /** The servers the app lists, with live refs. */
  servers: Accessor<readonly ServerRef[]>;
  /** The selected server's ref, or undefined while nothing resolves. */
  server: Accessor<ServerRef | undefined>;
  /** The selected server's id. */
  selectedID: Accessor<string | undefined>;
  /** Persists the user's choice for this screen. */
  select: (id: string) => void;
};

export function useServerSelection(screenKey: string): ServerSelection {
  const ctx = usePlugin();
  const servers = createMemo(() =>
    ctx.servers
      .list()
      .map((id) => ctx.servers.get(id))
      .filter((server): server is ServerRef => server !== undefined),
  );
  const [store, mutate] = ctx.storage.memory<SelectionValue>(`server-selection.${screenKey}`, {
    initial: { serverID: null },
  });
  const selectedID = createMemo(() =>
    resolveSelection(
      store.serverID ?? undefined,
      ctx.sessions.current()?.server?.id,
      servers().map((server) => server.id),
      servers().find((server) => server.builtin)?.id,
    ),
  );
  const server = createMemo(() => {
    const id = selectedID();
    return id === undefined ? undefined : servers().find((item) => item.id === id);
  });
  const select = (id: string): void => {
    mutate((draft) => {
      draft.serverID = id;
    });
  };
  return { servers, server, selectedID, select };
}

export type ServerSelectProps = {
  /** Translated control label (aria-label); the component owns no copy. */
  label: string;
  selection: ServerSelection;
  /** Translated fallback for a server without name and url. */
  fallback?: string | undefined;
  class?: string | undefined;
};

export function ServerSelect(props: ServerSelectProps) {
  const labelOf = (server: ServerRef): string =>
    server.name ?? hostOf(server.url) ?? props.fallback ?? server.id;
  return (
    <select
      class={`os-server-select${props.class ? ` ${props.class}` : ""}`}
      aria-label={props.label}
      title={props.label}
      value={props.selection.selectedID() ?? ""}
      onChange={(event) => {
        const id = (event.currentTarget as HTMLSelectElement).value;
        if (id) props.selection.select(id);
      }}
    >
      <For each={props.selection.servers()}>{(server) => <option value={server.id}>{labelOf(server)}</option>}</For>
    </select>
  );
}