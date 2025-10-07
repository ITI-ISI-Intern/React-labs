import { useState } from "react";

interface Note {
  id: number;
  text: string;
  done: boolean;
}

const NotesCard = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");

  const addNote = () => {
    if (!text.trim()) return;
    const newNote: Note = { id: Date.now(), text, done: false };
    setNotes([...notes, newNote]);
    setText("");
  };

  const toggleDone = (id: number) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, done: !n.done } : n
      )
    );
  };

  return (
    <div className="card">
      <h3>Notes</h3>
      <div className="note-input">
        <input
          type="text"
          placeholder="Add note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addNote}>Add</button>
      </div>
      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            className={note.done ? "done" : ""}
            onClick={() => toggleDone(note.id)}
            style={{
              backgroundColor: note.done ? "#c8f7c5" : "#fff",
              textDecoration: note.done ? "line-through" : "none",
            }}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotesCard;
