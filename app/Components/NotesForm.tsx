"use client";
import { useState, ChangeEvent } from "react";

export default function NotesForm() {
  const [note, setNote] = useState<string>("");
  const [notes, setNotes] = useState<string[]>([]);

  const addNote = () => {
    if (note.trim() === "") return;
    setNotes((prev) => [...prev, note]);
    setNote("");
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNote(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addNote();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-2xl font-bold mb-4">Notes App</h1>

      <p data-testid="desc" className="mb-4 text-gray-700">
        Add new notes in the list
      </p>

      <div className="flex gap-2 mb-6 justify-center w-full max-w-sm">
        <input
          type="text"
          placeholder="Enter a note"
          className="border px-2 py-1 rounded shadow flex-1 text-center"
          value={note}
          onChange={handleChange}
          onKeyDown={handleKeyPress}   // ✅ Added here
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add Note
        </button>
      </div>

      <ul className="space-y-2 w-full max-w-sm">
        {notes.map((n, i) => (
          <li
            key={i}
            className="border px-3 py-1 rounded shadow text-center"
          >
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
