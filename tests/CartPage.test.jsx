import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import CartPage from "../src/pages/CartPage";
import { renderWithProviders } from "./testUtils";

describe("CartPage", () => {
  it("shows empty state when no items exist", () => {
    renderWithProviders(<CartPage />);

    expect(
      screen.getByText("Your cart is currently empty."),
    ).toBeInTheDocument();
  });

  it("updates quantity and removes items", async () => {
    const user = userEvent.setup();

    renderWithProviders(<CartPage />, {
      initialItems: [
        { id: 1, title: "Sprint Shoe", price: 1000, image: "img", quantity: 1 },
      ],
    });

    await user.click(
      screen.getByRole("button", { name: "Increase quantity for Sprint Shoe" }),
    );
    expect(screen.getByLabelText("Quantity for Sprint Shoe")).toHaveTextContent(
      "2",
    );

    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(
      screen.getByText("Your cart is currently empty."),
    ).toBeInTheDocument();
  });
});
