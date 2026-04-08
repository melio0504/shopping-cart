import { describe, expect, it } from "vitest";
import {
  cartReducer,
  CART_ACTIONS,
  getCartCount,
  getCartTotal,
} from "../src/reducers/cartReducer";

const shoes = {
  id: 101,
  title: "Velocity Runner",
  price: 80,
  image: "https://example.com/shoes.jpg",
  category: "sports",
};

describe("cart reducer", () => {
  it("adds a new item", () => {
    const state = { items: [] };
    const nextState = cartReducer(state, {
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product: shoes, quantity: 2 },
    });

    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].quantity).toBe(2);
  });

  it("increments existing items when adding again", () => {
    const state = { items: [{ ...shoes, quantity: 1 }] };
    const nextState = cartReducer(state, {
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product: shoes, quantity: 2 },
    });

    expect(nextState.items[0].quantity).toBe(3);
  });

  it("removes item when decrement hits zero", () => {
    const state = { items: [{ ...shoes, quantity: 1 }] };
    const nextState = cartReducer(state, {
      type: CART_ACTIONS.DECREMENT_ITEM,
      payload: { id: shoes.id },
    });

    expect(nextState.items).toHaveLength(0);
  });

  it("calculates count and totals", () => {
    const items = [{ ...shoes, quantity: 3 }];
    expect(getCartCount(items)).toBe(3);
    expect(getCartTotal(items)).toBe(240);
  });
});
