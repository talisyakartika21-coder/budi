import { describe, expect, it } from "vitest";
import { isAvatarSizeAllowed, normalizeName, relativeTime } from "./comments";

const HOUR = 3600 * 1000;

describe("comments rules", () => {
  it("allows avatar photos up to exactly 5MB", () => {
    expect(isAvatarSizeAllowed(5 * 1024 * 1024)).toBe(true);
  });
  it("rejects avatar photos over 5MB", () => {
    expect(isAvatarSizeAllowed(5 * 1024 * 1024 + 1)).toBe(false);
  });
  it("uses 'Pengunjung' when the name is left empty", () => {
    expect(normalizeName("   ")).toBe("Pengunjung");
  });
  it("shows hours and days like 19h ago and 2d ago", () => {
    const now = Date.now();
    expect(relativeTime(now - 19 * HOUR, now)).toBe("19h ago");
    expect(relativeTime(now - 26 * HOUR, now)).toBe("1d ago");
    expect(relativeTime(now - 50 * HOUR, now)).toBe("2d ago");
  });
});
