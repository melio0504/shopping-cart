import PropTypes from "prop-types";
import { formatCurrency } from "../utils/currency";

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />

      <div className="cart-item-content">
        <h3>{item.title}</h3>
        <p className="cart-item-price">{formatCurrency(item.price)}</p>

        <div className="quantity-row">
          <button
            type="button"
            className="quantity-btn"
            aria-label={`Decrease quantity for ${item.title}`}
            onClick={() => onDecrement(item.id)}
          >
            -
          </button>
          <span
            className="quantity-value"
            aria-label={`Quantity for ${item.title}`}
          >
            {item.quantity}
          </span>
          <button
            type="button"
            className="quantity-btn"
            aria-label={`Increase quantity for ${item.title}`}
            onClick={() => onIncrement(item.id)}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item-end">
        <p className="cart-item-subtotal">
          {formatCurrency(item.price * item.quantity)}
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
