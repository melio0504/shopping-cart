import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { CartProvider } from "../src/context/CartContext";
import { render } from "@testing-library/react";

vi.mock("../src/api/fakeStore", () => ({
  fetchProducts: vi.fn().mockResolvedValue([
    {
      id: 88,
      title: "Stride Lite",
      price: 1999,
      image: "https://example.com/stride.jpg",
      category: "shoes",
      description: "Fast shoe",
    },
  ]),
}));

describe("app flow", () => {
  it("updates cart badge in real time as user adds/removes items", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/shop"]}>
        <CartProvider>
          <App />
        </CartProvider>
      </MemoryRouter>,
    );

    await screen.findByRole("heading", { name: "Stride Lite" });

    await user.click(screen.getByRole("button", { name: "Add To Cart" }));
    expect(screen.getByText("1")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /^Cart/ }));
    expect(
      await screen.findByRole("heading", { name: "Stride Lite" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
