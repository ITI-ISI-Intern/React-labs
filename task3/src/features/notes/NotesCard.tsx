import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { addNote, toggleDone } from './notesSlice';

export default function NotesCard() {
  const notes = useAppSelector(state => state.notes);
  const dispatch = useAppDispatch();
  const [noteText, setNoteText] = useState('');

  return (
    <div style={{ border: '1px solid', padding: 16, minWidth: 220 }}>
      <h3>Notes</h3>
      <form onSubmit={e => {
        e.preventDefault();
        if (noteText.trim()) {
          dispatch(addNote(noteText));
          setNoteText('');
        }
      }}>
        <input
          value={noteText}
          onChange={e => setNoteText(e.target.value)}
          placeholder="Add a note"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {notes.map(note =>
          <li
            key={note.id}
            style={{
              color: note.done ? 'green' : undefined,
              textDecoration: note.done ? 'line-through' : undefined,
              cursor: 'pointer'
            }}
            onClick={() => dispatch(toggleDone(note.id))}
          >
            {note.text}
          </li>
        )}
      </ul>
    </div>
  );
}
