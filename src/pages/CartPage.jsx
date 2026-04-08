import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/useCart";
import { formatCurrency } from "../utils/currency";

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  if (!cartItems.length) {
    return (
      <section className="container page-section">
        <h1 className="section-title">Your Cart</h1>
        <div className="empty-state">
          <p>Your cart is currently empty.</p>
          <Link to="/shop" className="cta-button">
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <h1 className="section-title">Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-list" aria-label="Cart item list">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrement={incrementItem}
              onDecrement={decrementItem}
              onRemove={removeItem}
            />
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <span>{cartCount}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
          <button type="button" className="cta-button" onClick={clearCart}>
            Clear Cart
          </button>
        </aside>
      </div>
    </section>
  );
}
