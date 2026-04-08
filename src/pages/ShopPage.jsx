import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/useCart";
import { fetchProducts } from "../api/fakeStore";

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem } = useCart();

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      setError("");
      const data = await fetchProducts(12);
      setProducts(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  if (isLoading) {
    return (
      <section className="container page-section">
        <h1 className="section-title">Shop</h1>
        <p role="status">Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container page-section">
        <h1 className="section-title">Shop</h1>
        <p className="error-text" role="alert">
          {error}
        </p>
        <button type="button" className="cta-button" onClick={loadProducts}>
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <h1 className="section-title">Shop</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addItem}
          />
        ))}
      </div>
    </section>
  );
}
