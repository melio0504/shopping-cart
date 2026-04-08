import PropTypes from "prop-types";
import { useEffect, useMemo, useReducer } from "react";
import {
  cartReducer,
  CART_ACTIONS,
  getCartCount,
  getCartTotal,
} from "../reducers/cartReducer";
import { loadCartItems, saveCartItems } from "../utils/cartStorage";
import { CartContext } from "./CartContextObject";

function initCartState() {
  return {
    items: loadCartItems(),
  };
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initCartState);

  useEffect(() => {
    saveCartItems(state.items);
  }, [state.items]);

  const value = useMemo(
    () => ({
      cartItems: state.items,
      cartCount: getCartCount(state.items),
      cartTotal: getCartTotal(state.items),
      addItem: (product, quantity) =>
        dispatch({
          type: CART_ACTIONS.ADD_ITEM,
          payload: { product, quantity },
        }),
      setItemQuantity: (id, quantity) =>
        dispatch({
          type: CART_ACTIONS.SET_QUANTITY,
          payload: { id, quantity },
        }),
      incrementItem: (id) =>
        dispatch({
          type: CART_ACTIONS.INCREMENT_ITEM,
          payload: { id },
        }),
      decrementItem: (id) =>
        dispatch({
          type: CART_ACTIONS.DECREMENT_ITEM,
          payload: { id },
        }),
      removeItem: (id) =>
        dispatch({
          type: CART_ACTIONS.REMOVE_ITEM,
          payload: { id },
        }),
      clearCart: () => dispatch({ type: CART_ACTIONS.CLEAR }),
    }),
    [state.items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
