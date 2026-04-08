import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/useCart";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar" aria-label="Top navigation">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand-link" aria-label="Sport Cart home">
          RANDOM SHOP
        </NavLink>

        <nav aria-label="Main">
          <ul className="nav-list">
            <li>
              <NavLink to="/" className="nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className="nav-link">
                Shop
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="nav-link cart-link">
                <ShoppingCart className="cart-icon" aria-hidden="true" />
                <span className="sr-only">Cart</span>
                <span
                  className="cart-badge"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {cartCount}
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
