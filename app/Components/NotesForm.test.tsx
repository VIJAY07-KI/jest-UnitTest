import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NotesForm from "./NotesForm"

describe("NotesForm Component", () => {
  it("renders title and description", () => {
    render(<NotesForm />);
    expect(screen.getByText("Notes App")).toBeInTheDocument();
    expect(screen.getByTestId("desc")).toHaveTextContent("Add new notes in the list");
  });

  it("starts with an empty list", () => {
    render(<NotesForm />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("adds a note when clicking the button", () => {
    render(<NotesForm />);
    const input = screen.getByPlaceholderText("Enter a note");
    const button = screen.getByRole("button", { name: /add note/i });

    fireEvent.change(input, { target: { value: "My first note" } });
    fireEvent.click(button);

    expect(screen.getByText("My first note")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("does not add empty note", () => {
    render(<NotesForm />);
    const button = screen.getByRole("button", { name: /add note/i });
    fireEvent.click(button);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("adds a note when pressing Enter", async () => {
    render(<NotesForm />);
    const input = screen.getByPlaceholderText("Enter a note");
    const user = userEvent.setup();

    await user.type(input, "My second note{enter}");

    expect(screen.getByText("My second note")).toBeInTheDocument();
  });

  it("adds multiple notes", () => {
    render(<NotesForm />);
    const input = screen.getByPlaceholderText("Enter a note");
    const button = screen.getByRole("button", { name: /add note/i });

    fireEvent.change(input, { target: { value: "Note 1" } });
    fireEvent.click(button);

    fireEvent.change(input, { target: { value: "Note 2" } });
    fireEvent.click(button);

    const notes = screen.getAllByRole("listitem");
    expect(notes).toHaveLength(2);
    expect(notes[0]).toHaveTextContent("Note 1");
    expect(notes[1]).toHaveTextContent("Note 2");
  });
});
it("adds a note when pressing Enter", async () => {
  render(<NotesForm />);
  const input = screen.getByPlaceholderText("Enter a note");

  const user = userEvent.setup();
  await user.type(input, "My second note{enter}")
  expect(await screen.findByText("My second note")).toBeInTheDocument();
});
