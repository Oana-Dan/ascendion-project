import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("App renders books", () => {
  render(<App />);
  const books = screen.getAllByAltText("Book");
  expect(books).toHaveLength(5);
});

test("App renders button", () => {
  render(<App />);
  const button = screen.getByRole("button", { name: /add a book/i });
  expect(button).toBeInTheDocument();
});

test("App adds a book after button is clicked", () => {
  render(<App />);
  const button = screen.getByRole("button", { name: /add a book/i });
  fireEvent.click(button);
  const updatedBooks = screen.getAllByAltText("Book");
  expect(updatedBooks).toHaveLength(5);
});
