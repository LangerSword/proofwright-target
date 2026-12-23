import { describe, expect, it } from "vitest";
import { isAbsoluteUrl } from "../../src/urls/joinUrl";

describe("isAbsoluteUrl prefix boundary (line 15)", () => {
  it("accepts an exact http:// prefix on the boundary", () => {
    expect(isAbsoluteUrl("http://example.com")).toBe(true);
    expect(isAbsoluteUrl("http://")).toBe(true);
  });

  it("accepts https:// when the http:// branch is false", () => {
    expect(isAbsoluteUrl("https://example.com/path")).toBe(true);
    expect(isAbsoluteUrl("https://")).toBe(true);
  });

  it("rejects inputs one character short of the prefix", () => {
    expect(isAbsoluteUrl("http:/example.com")).toBe(false);
    expect(isAbsoluteUrl("https:/example.com")).toBe(false);
    expect(isAbsoluteUrl("http")).toBe(false);
    expect(isAbsoluteUrl("")).toBe(false);
  });

  it("rejects scheme variants that only contain the prefix mid-string", () => {
    expect(isAbsoluteUrl("ftp://example.com")).toBe(false);
    expect(isAbsoluteUrl("xhttp://example.com")).toBe(false);
    expect(isAbsoluteUrl("HTTP://example.com")).toBe(false);
    expect(isAbsoluteUrl("HTTPS://example.com")).toBe(false);
  });
});
