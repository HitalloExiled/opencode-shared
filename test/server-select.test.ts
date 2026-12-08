import { expect, test } from "bun:test";
import { resolveSelection } from "../src/gui/server-identity";

test("the stored choice wins while it is still listed", () => {
  expect(resolveSelection("sandbox", "local", ["local", "sandbox"], "local")).toBe("sandbox");
});

test("a stale stored choice falls back to the session server", () => {
  expect(resolveSelection("gone", "local", ["local"], "local")).toBe("local");
});

test("without a stored choice the session server is used", () => {
  expect(resolveSelection(undefined, "session", ["local", "session"], "local")).toBe("session");
});

test("a session server that is not listed is ignored", () => {
  expect(resolveSelection(undefined, "gone", ["local"], "local")).toBe("local");
});

test("the builtin server is the last resort", () => {
  expect(resolveSelection(undefined, undefined, ["remote"], "remote")).toBe("remote");
  expect(resolveSelection(undefined, undefined, [], undefined)).toBe(undefined);
});