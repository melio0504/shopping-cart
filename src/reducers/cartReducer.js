import { sanitizeQuantity } from "../utils/quantity";

export const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  SET_QUANTITY: "SET_QUANTITY",
  INCREMENT_ITEM: "INCREMENT_ITEM",
  DECREMENT_ITEM: "DECREMENT_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  HYDRATE: "HYDRATE",
  CLEAR: "CLEAR",
};

export function getCartCount(items) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

function upsertItem(items, product, quantity) {
  const qty = sanitizeQuantity(quantity);
  const existingItem = items.find((item) => item.id === product.id);

  if (!existingItem) {
    return [...items, { ...product, quantity: qty }];
  }

  return items.map((item) =>
    item.id === product.id ? { ...item, quantity: item.quantity + qty } : item,
  );
}

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM:
      return {
        ...state,
        items: upsertItem(
          state.items,
          action.payload.product,
          action.payload.quantity,
        ),
      };

    case CART_ACTIONS.SET_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: sanitizeQuantity(action.payload.quantity) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case CART_ACTIONS.INCREMENT_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case CART_ACTIONS.DECREMENT_ITEM:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };

    case CART_ACTIONS.HYDRATE:
      return {
        ...state,
        items: action.payload.items,
      };

    case CART_ACTIONS.CLEAR:
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}
