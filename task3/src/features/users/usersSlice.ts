import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersState {
  users: User[];
  user: User | null;
  loading: boolean;
  error: string | null;
  notFound: boolean;
}

const initialState: UsersState = {
  users: [],
  user: null,
  loading: false,
  error: null,
  notFound: false,
};

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return await res.json() as User[];
});

export const fetchUserById = createAsyncThunk<User, number, { rejectValue: string }>(
  'users/fetchById',
  async (id, { rejectWithValue }) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (res.status === 404) return rejectWithValue('User not found');
    return await res.json() as User;
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUser(state) {
      state.user = null;
      state.notFound = false;
      state.error = null;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, state => {
        state.loading = true;
        state.error = null;
        state.users = [];
        state.notFound = false;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch';
      })
      .addCase(fetchUserById.pending, state => {
        state.loading = true;
        state.error = null;
        state.user = null;
        state.notFound = false;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed';
        state.notFound = true;
      });
  }
});

export const { clearUser } = usersSlice.actions;
export default usersSlice.reducer;
