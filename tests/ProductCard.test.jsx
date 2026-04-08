import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ProductCard from "../src/components/ProductCard";
import { renderWithProviders } from "./testUtils";

const product = {
  id: 1,
  title: "Runner Tee",
  price: 899,
  image: "https://example.com/tee.jpg",
  category: "tops",
};

describe("ProductCard", () => {
  it("renders product information", () => {
    renderWithProviders(
      <ProductCard product={product} onAddToCart={vi.fn()} />,
    );

    expect(
      screen.getByRole("heading", { name: product.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Add To Cart" }),
    ).toBeInTheDocument();
  });

  it("sends sanitized quantity on add", async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();

    renderWithProviders(
      <ProductCard product={product} onAddToCart={onAddToCart} />,
    );

    const input = screen.getByRole("spinbutton");
    await user.clear(input);
    await user.type(input, "3");
    await user.click(screen.getByRole("button", { name: "Add To Cart" }));

    expect(onAddToCart).toHaveBeenCalledWith(product, 3);
  });
});
