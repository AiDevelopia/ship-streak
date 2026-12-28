
import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./safe-redirect";

describe("getSafeRedirectPath", () => {
  it("allows the home page", () => {
    expect(getSafeRedirectPath("/")).toBe("/");
  });

  it("blocks dot segments that turn into another site", () => {
    expect(getSafeRedirectPath("/.//evil.example")).toBe("/");
    expect(getSafeRedirectPath("/a/..//evil.example")).toBe("/");
    expect(getSafeRedirectPath("/%2e%2e//evil.example")).toBe("/");
  });

  it("allows a local page", () => {
    expect(getSafeRedirectPath("/leaderboard")).toBe("/leaderboard");
  });

  it("preserves local query parameters and hashes", () => {
    expect(getSafeRedirectPath("/log?draft=1#form")).toBe(
      "/log?draft=1#form",
    );
  });

  it("blocks external URLs", () => {
    expect(getSafeRedirectPath("https://evil.example")).toBe("/");
  });

  it("blocks protocol-relative URLs", () => {
    expect(getSafeRedirectPath("//evil.example")).toBe("/");
  });

  it("blocks backslash redirects", () => {
    expect(getSafeRedirectPath("/\\evil.example")).toBe("/");
  });

  it("blocks non-path values", () => {
    expect(getSafeRedirectPath("javascript:alert(1)")).toBe("/");
  });

  it("handles missing values", () => {
    expect(getSafeRedirectPath(null)).toBe("/");
    expect(getSafeRedirectPath(undefined)).toBe("/");
  });
});
