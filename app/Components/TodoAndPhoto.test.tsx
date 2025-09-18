import { render, screen } from "@testing-library/react";
import Todo from "./TodoAndPhoto"

// mock fetch
global.fetch = jest.fn();
const mockFetch = fetch as jest.Mock;

const mockTodos = [
  { id: 1, title: "Todo 1" },
  { id: 2, title: "Todo 2" },
  { id: 3, title: "Todo 3" },
];

const mockPhotos = [
  { id: 1, title: "Photo 1", thumbnailUrl: "http://placekitten.com/100/100" },
  { id: 2, title: "Photo 2", thumbnailUrl: "http://placekitten.com/200/200" },
  { id: 3, title: "Photo 3", thumbnailUrl: "http://placekitten.com/300/300" },
];

describe("Todo Component", () => {
  beforeEach(() => {
    mockFetch.mockImplementation((url: string) => {
      if (url.includes("todos")) {
        return Promise.resolve({ json: () => Promise.resolve(mockTodos) });
      }
      if (url.includes("photos")) {
        return Promise.resolve({ json: () => Promise.resolve(mockPhotos) });
      }
      return Promise.reject("Unknown URL");
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state initially", () => {
    render(<Todo />);
    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  it("renders todos after fetch", async () => {
    render(<Todo />);
    const todoItems = await screen.findAllByTestId("todo-item");
    expect(todoItems.length).toBeGreaterThan(0);
    expect(screen.getByText("Todo 1")).toBeInTheDocument();
    expect(screen.getByText("Todo 2")).toBeInTheDocument();
  });

  it("renders photos after fetch", async () => {
    render(<Todo />);
    const photoItems = await screen.findAllByTestId("photo-item");
    expect(photoItems.length).toBeGreaterThan(0);
    expect(screen.getByAltText("Photo 1")).toBeInTheDocument();
    expect(screen.getByText("Photo 1")).toBeInTheDocument();
  });

  it("calls fetch twice (todos and photos)", async () => {
    render(<Todo />);
    await screen.findAllByTestId("todo-item"); // ensures fetch completed
    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(mockFetch).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/todos");
    expect(mockFetch).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/photos");
  });
});
