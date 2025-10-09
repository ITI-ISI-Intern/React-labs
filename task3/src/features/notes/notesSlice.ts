import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Note {
  id: number;
  text: string;
  done: boolean;
}

const notesSlice = createSlice({
  name: 'notes',
  initialState: [] as Note[],
  reducers: {
    addNote: {
      reducer(state, action: PayloadAction<Note>) {
        state.push(action.payload);
      },
      prepare(text: string) {
        return {
          payload: { id: Date.now(), text, done: false }
        }
      }
    },
    toggleDone(state, action: PayloadAction<number>) {
      const note = state.find(n => n.id === action.payload);
      if (note) note.done = !note.done;
    },
  }
});

export const { addNote, toggleDone } = notesSlice.actions;
export default notesSlice.reducer;
