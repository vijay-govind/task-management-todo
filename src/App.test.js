import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("Task Management App", () => {
  test("adds a task and displays it in the list", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/enter task/i);

    const addButton = screen.getByRole("button", {
      name: /add task/i,
    });

    fireEvent.change(input, {
      target: { value: "Add New Task 1" },
    });

    fireEvent.click(addButton);

    expect(
      screen.getByText("Add New Task 1")
    ).toBeInTheDocument();
  });
});
