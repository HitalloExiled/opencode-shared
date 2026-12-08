/**
 * Server identity chip: which server a panel loaded on, and where its data
 * comes from. It merges the app-side `ServerRef` (name/url/flags) with the
 * server-process block a plugin reports from its status RPC
 * (pid/hostname/version/dbPath). Every field is optional, so a chip degrades
 * to whatever is known instead of failing.
 */

import { createEffect, createMemo, createSignal, onCleanup, Show } from "solid-js";
import type { Accessor } from "solid-js";
import type { ServerRef } from "@opencode/plugin/gui";
import { StatusChip, type ChipTone } from "./chip";
import {
  mergeIdentity,
  serverDump,
  serverLabel,
  type ServerBlock,
  type ServerIdentity,
} from "./server-identity";

export type ServerChipProps = {
  identity: ServerIdentity | undefined;
  /** Translated label used when the identity has no name and no url. */
  fallback?: string | undefined;
  /** Translated tooltip override; defaults to the technical field dump. */
  title?: string | undefined;
  tone?: ChipTone | undefined;
  class?: string | undefined;
};

export function ServerChip(props: ServerChipProps) {
  const identity = () => props.identity;
  const label = () => {
    const value = identity();
    return value ? serverLabel(value, props.fallback) : "";
  };
  const tone = (): ChipTone => {
    const value = identity();
    if (!value) return "neutral";
    if (value.connected === false) return "warning";
    return props.tone ?? "neutral";
  };
  const title = () => {
    const value = identity();
    return props.title ?? (value ? serverDump(value) : undefined);
  };
  return (
    <Show when={label()}>
      <StatusChip label={label()} tone={tone()} title={title()} class={props.class} />
    </Show>
  );
}

/**
 * Resolves the identity of the server a surface is mounted on. Merges the
 * app-side `ServerRef` with the plugin's server-process block. When the block
 * is not available yet, it falls back to `server.info()` once per server id,
 * so the chip fills in without waiting on the plugin's status RPC.
 */
export function useServerIdentity(
  server: Accessor<ServerRef | undefined>,
  block: Accessor<ServerBlock | undefined>,
): Accessor<ServerIdentity | undefined> {
  const [info, setInfo] = createSignal<ServerBlock | undefined>(undefined);
  const [infoFor, setInfoFor] = createSignal<string>("");

  createEffect(() => {
    const value = server();
    const id = value?.id;
    if (!id) return;
    // The plugin's block is the source of truth; only fall back when absent.
    if (block()) return;
    if (infoFor() === id) return;
    setInfoFor(id);
    let cancelled = false;
    value.client.server
      .info()
      .then((result) => {
        if (cancelled) return;
        setInfo({ pid: result.pid, hostname: result.hostname, appVersion: result.version });
      })
      .catch(() => undefined);
    onCleanup(() => {
      cancelled = true;
    });
  });

  return createMemo(() => {
    const value = server();
    return mergeIdentity(
      value
        ? {
            name: value.name,
            url: value.url,
            builtin: value.builtin,
            local: value.local,
            connected: value.connected,
          }
        : undefined,
      block() ?? info(),
    );
  });
}