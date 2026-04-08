export const CART_STORAGE_KEY = "shopping-cart-items";

export function loadCartItems() {
  try {
    const rawItems = localStorage.getItem(CART_STORAGE_KEY);

    if (!rawItems) {
      return [];
    }

    const parsedItems = JSON.parse(rawItems);
    if (!Array.isArray(parsedItems)) {
      return [];
    }

    return parsedItems
      .filter((item) => typeof item?.id === "number")
      .map((item) => ({
        ...item,
        quantity:
          Number.isInteger(item.quantity) && item.quantity > 0
            ? item.quantity
            : 1,
      }));
  } catch {
    return [];
  }
}

export function saveCartItems(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage can be unavailable in private mode or restricted environments.
  }
}
