import { describe, expect, it } from "vitest";
import { nextQuantity, sanitizeQuantity } from "../src/utils/quantity";

describe("quantity utils", () => {
  it("sanitizes invalid values to fallback", () => {
    expect(sanitizeQuantity("abc")).toBe(1);
    expect(sanitizeQuantity("", 2)).toBe(2);
  });

  it("prevents values below one", () => {
    expect(sanitizeQuantity(0)).toBe(1);
    expect(nextQuantity(1, -1)).toBe(1);
  });

  it("increments values correctly", () => {
    expect(nextQuantity(2, 1)).toBe(3);
  });
});
