import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Navbar from "../src/components/Navbar";
import { renderWithProviders } from "./testUtils";

describe("Navbar", () => {
  it("shows cart count from context state", () => {
    renderWithProviders(<Navbar />, {
      initialItems: [
        { id: 1, title: "x", price: 20, image: "img", quantity: 4 },
      ],
    });

    expect(screen.getByText("4")).toBeInTheDocument();
  });
});
