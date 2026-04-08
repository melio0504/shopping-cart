const FAKE_STORE_ENDPOINT = "https://fakestoreapi.com/products";

export function mapProduct(rawProduct) {
  return {
    id: rawProduct.id,
    title: rawProduct.title,
    price: rawProduct.price,
    image: rawProduct.image,
    category: rawProduct.category,
    description: rawProduct.description,
  };
}

export async function fetchProducts() {
  const response = await fetch(FAKE_STORE_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load products right now. Please try again.");
  }

  const rawProducts = await response.json();
  return rawProducts.map(mapProduct);
}
