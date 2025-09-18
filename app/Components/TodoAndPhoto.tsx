"use client";
import { useEffect, useState } from "react";

interface Todo {
  id: number;
  title: string;
}

interface Photo {
  id: number;
  title: string;
  thumbnailUrl: string;
}

export default function Todo() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch todos
        const todosRes = await fetch("https://jsonplaceholder.typicode.com/todos");
        const todosData: Todo[] = await todosRes.json();

        // Fetch photos
        const photosRes = await fetch("https://jsonplaceholder.typicode.com/photos");
        const photosData: Photo[] = await photosRes.json();

        // Save only first 5 items
        setTodos(todosData.slice(0, 5));
        setPhotos(photosData.slice(0, 5));
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div className="p-6">
      {/* Todos */}
      <h1 className="text-xl font-bold mb-4">First 5 Todo Names</h1>
      <ul className="mb-8 space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            data-testid="todo-item"
            className="border p-2 rounded shadow"
          >
            {todo.title}
          </li>
        ))}
      </ul>

      {/* Photos */}
      <h1 className="text-xl font-bold mb-4">First 5 Photos</h1>
      <div className="grid grid-cols-2 gap-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            data-testid="photo-item"
            className="border p-2 rounded shadow"
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              className="rounded mb-2"
            />
            <p className="text-sm">{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
