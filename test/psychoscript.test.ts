import { expect, test } from "bun:test";

import { formatNumber, intlTag, interpolate, supportedLocale } from "../src/psychoscript/i18n";
import { createChunkScroll, scrollStep } from "../src/psychoscript/scroll";
import { rpcErrorMessage } from "../src/psychoscript/states";

test("supportedLocale maps pt tags to pt-br, everything else to en-us", () => {
  expect(supportedLocale("pt-BR")).toBe("pt-br");
  expect(supportedLocale("pt")).toBe("pt-br");
  expect(supportedLocale("en-US")).toBe("en-us");
  expect(supportedLocale(undefined)).toBe("en-us");
});

test("intlTag returns BCP 47 tags", () => {
  expect(intlTag("pt-br")).toBe("pt-BR");
  expect(intlTag("en-us")).toBe("en-US");
});

test("interpolate replaces positional placeholders", () => {
  expect(interpolate("olá {0}, {1}", ["A", 2])).toBe("olá A, 2");
  expect(interpolate("sem args", [])).toBe("sem args");
});

test("formatters honor the tag", () => {
  expect(formatNumber(1234.5, "en-US")).toBe("1,234.5");
  expect(formatNumber(1234.5, "pt-BR")).toBe("1.234,5");
});

test("scrollStep keeps a line of overlap and a minimum", () => {
  expect(scrollStep(200)).toBe(152);
  expect(scrollStep(10)).toBe(48);
});

test("chunked scroll primes, grows at the bottom and caps", () => {
  const scroll = createChunkScroll({ chunk: 10, threshold: 0.85 });
  expect(scroll.visible(25)).toBe(10);
  expect(scroll.onScroll(25, 0.5)).toBe(false);
  expect(scroll.visible(25)).toBe(10);
  expect(scroll.onScroll(25, 0.9)).toBe(true);
  expect(scroll.visible(25)).toBe(20);
  expect(scroll.onScroll(25, 0.9)).toBe(true);
  expect(scroll.visible(25)).toBe(25);
  expect(scroll.onScroll(25, 0.9)).toBe(false);
  scroll.reset();
  expect(scroll.visible(3)).toBe(3);
});

test("rpcErrorMessage pulls the human-readable field", () => {
  expect(rpcErrorMessage(new Error("boom"))).toBe("boom");
  expect(rpcErrorMessage("plain")).toBe("plain");
  expect(rpcErrorMessage({ message: "m", type: "t" })).toBe("m");
  expect(rpcErrorMessage({ type: "t" })).toBe("t");
  expect(rpcErrorMessage({ _tag: "Tagged" })).toBe("Tagged");
  expect(rpcErrorMessage(null)).toBe("null");
});