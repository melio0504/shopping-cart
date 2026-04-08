import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ShopPage from "../src/pages/ShopPage";
import { renderWithProviders } from "./testUtils";

vi.mock("../src/api/fakeStore", () => ({
  fetchProducts: vi.fn(),
}));

import { fetchProducts } from "../src/api/fakeStore";

const mockProducts = [
  {
    id: 1,
    title: "Pro Runner",
    price: 2500,
    image: "https://example.com/1.jpg",
    category: "shoes",
    description: "Lightweight",
  },
];

describe("ShopPage", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders loading then products", async () => {
    fetchProducts.mockResolvedValue(mockProducts);

    renderWithProviders(<ShopPage />);

    expect(screen.getByText("Loading products...")).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Pro Runner" }),
    ).toBeInTheDocument();
  });

  it("renders error and retries", async () => {
    const user = userEvent.setup();
    fetchProducts
      .mockRejectedValueOnce(new Error("Request failed"))
      .mockResolvedValueOnce(mockProducts);

    renderWithProviders(<ShopPage />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Request failed",
    );
    await user.click(screen.getByRole("button", { name: "Try Again" }));
    expect(
      await screen.findByRole("heading", { name: "Pro Runner" }),
    ).toBeInTheDocument();
  });
});
