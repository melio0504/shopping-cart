import PropTypes from "prop-types";
import { useState } from "react";
import { formatCurrency } from "../utils/currency";
import { nextQuantity, sanitizeQuantity } from "../utils/quantity";

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const onInputChange = (event) => {
    setQuantity(event.target.value);
  };

  const onInputBlur = () => {
    setQuantity((currentQuantity) => sanitizeQuantity(currentQuantity));
  };

  const addToCart = () => {
    const sanitizedQuantity = sanitizeQuantity(quantity);
    onAddToCart(product, sanitizedQuantity);
    setQuantity(1);
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="product-price">{formatCurrency(product.price)}</p>

        <div className="quantity-row">
          <button
            type="button"
            className="quantity-btn"
            aria-label={`Decrease quantity for ${product.title}`}
            onClick={() =>
              setQuantity((currentQuantity) =>
                nextQuantity(currentQuantity, -1),
              )
            }
          >
            -
          </button>

          <label className="quantity-label">
            <span className="sr-only">Quantity for {product.title}</span>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={onInputChange}
              onBlur={onInputBlur}
            />
          </label>

          <button
            type="button"
            className="quantity-btn"
            aria-label={`Increase quantity for ${product.title}`}
            onClick={() =>
              setQuantity((currentQuantity) => nextQuantity(currentQuantity, 1))
            }
          >
            +
          </button>
        </div>

        <button type="button" className="cta-button" onClick={addToCart}>
          Add To Cart
        </button>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
};
