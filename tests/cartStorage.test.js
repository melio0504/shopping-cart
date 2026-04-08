import { beforeEach, describe, expect, it } from "vitest";
import { loadCartItems, saveCartItems } from "../src/utils/cartStorage";

describe("cart storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves and loads cart items", () => {
    const items = [
      { id: 1, title: "Item", price: 10, image: "x", quantity: 2 },
    ];
    saveCartItems(items);

    expect(loadCartItems()).toEqual(items);
  });

  it("returns an empty list for malformed data", () => {
    localStorage.setItem("shopping-cart-items", "{oops");
    expect(loadCartItems()).toEqual([]);
  });
});
