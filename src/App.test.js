import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App";

test("visitors can browse a product and add it to their bag", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("heading", { name: /make room for/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: /explore the collection/i }));

  const addButtons = screen.getAllByRole("button", { name: /add .* to cart/i });
  fireEvent.click(addButtons[0]);
  expect(screen.getByRole("status")).toHaveTextContent("Added to bag");
  fireEvent.click(screen.getByRole("link", { name: /shopping bag, 1 item/i }));

  expect(screen.getByRole("heading", { name: /your bag/i })).toBeInTheDocument();
  expect(screen.getByText("Sculpted ceramic vase")).toBeInTheDocument();
  expect(within(screen.getByRole("complementary")).getByText("$38")).toBeInTheDocument();
});

test("visitors can update a bag and complete the demo checkout", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("link", { name: /explore the collection/i }));
  fireEvent.click(screen.getAllByRole("button", { name: /add .* to cart/i })[0]);
  fireEvent.click(screen.getByRole("link", { name: /shopping bag, 1 item/i }));
  fireEvent.click(screen.getByRole("button", { name: /add one sculpted ceramic vase/i }));

  expect(screen.getByText("Complimentary", { exact: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /place demo order/i }));

  expect(screen.getByRole("heading", { name: /your demo order is in/i })).toBeInTheDocument();
  expect(screen.getByText(/no payment was taken/i)).toBeInTheDocument();
});
