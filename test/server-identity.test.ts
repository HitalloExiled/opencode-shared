import { describe, expect, test } from "bun:test";
import { hostOf, mergeIdentity, serverDump, serverLabel } from "../src/gui/server-identity";

describe("hostOf", () => {
  test("returns the host of an http url", () => {
    expect(hostOf("http://localhost:4096")).toBe("localhost:4096");
    expect(hostOf("https://example.com/path")).toBe("example.com");
  });

  test("returns undefined for absent or malformed urls", () => {
    expect(hostOf(undefined)).toBeUndefined();
    expect(hostOf("")).toBeUndefined();
    expect(hostOf("not a url")).toBeUndefined();
  });
});

describe("serverLabel", () => {
  test("prefers the name", () => {
    expect(serverLabel({ name: "sidecar", url: "http://localhost:4096" })).toBe("sidecar");
  });

  test("falls back to the url host when there is no name", () => {
    expect(serverLabel({ url: "http://localhost:4096" })).toBe("localhost:4096");
  });

  test("falls back to the caller label when there is neither", () => {
    expect(serverLabel({}, "desktop")).toBe("desktop");
    expect(serverLabel({})).toBe("");
  });
});

describe("serverDump", () => {
  test("lists only the known fields, in order", () => {
    const dump = serverDump({
      name: "sidecar",
      url: "http://localhost:4096",
      pid: 42,
      hostname: "box",
      appVersion: "2.4.5",
      dbPath: "/home/user/plans.db",
    });
    expect(dump).toBe(
      ["sidecar", "http://localhost:4096", "pid 42", "host box", "version 2.4.5", "db /home/user/plans.db"].join("\n"),
    );
  });

  test("omits undefined fields", () => {
    expect(serverDump({ name: "sidecar" })).toBe("sidecar");
    expect(serverDump({})).toBe("");
  });
});

describe("mergeIdentity", () => {
  test("merges a ref with a block", () => {
    const merged = mergeIdentity(
      { name: "sidecar", url: "http://localhost:4096", builtin: true, local: true, connected: true },
      { pid: 42, hostname: "box", appVersion: "2.4.5", dbPath: "/p.db" },
    );
    expect(merged).toEqual({
      name: "sidecar",
      url: "http://localhost:4096",
      builtin: true,
      local: true,
      connected: true,
      pid: 42,
      hostname: "box",
      appVersion: "2.4.5",
      dbPath: "/p.db",
    });
  });

  test("works with a block only", () => {
    const merged = mergeIdentity(undefined, { dbPath: "/p.db" });
    expect(merged).toEqual({
      name: undefined,
      url: undefined,
      builtin: undefined,
      local: undefined,
      connected: undefined,
      pid: undefined,
      hostname: undefined,
      appVersion: undefined,
      dbPath: "/p.db",
    });
  });

  test("returns undefined when there is neither ref nor block", () => {
    expect(mergeIdentity(undefined, undefined)).toBeUndefined();
  });
});