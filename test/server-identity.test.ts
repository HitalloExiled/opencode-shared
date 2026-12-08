import { describe, expect, test } from "bun:test";
import { hostOf } from "../src/gui/server-identity";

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