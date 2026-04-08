import PropTypes from "prop-types";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../src/context/CartContext";

export function renderWithProviders(
  ui,
  { route = "/", initialItems = [] } = {},
) {
  localStorage.setItem("shopping-cart-items", JSON.stringify(initialItems));

  function Wrapper({ children }) {
    return (
      <MemoryRouter initialEntries={[route]}>
        <CartProvider>{children}</CartProvider>
      </MemoryRouter>
    );
  }

  Wrapper.propTypes = {
    children: PropTypes.node.isRequired,
  };

  return render(ui, { wrapper: Wrapper });
}
