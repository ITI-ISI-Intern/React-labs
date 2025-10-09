import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchUsers, fetchUserById, clearUser } from './usersSlice';

export default function UsersCard() {
  const dispatch = useAppDispatch();
  const { users, user, loading, error, notFound } = useAppSelector(state => state.users);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (!input) dispatch(fetchUsers());
    // eslint-disable-next-line
  }, [dispatch, input]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) {
      dispatch(clearUser());
      dispatch(fetchUsers());
    } else {
      dispatch(fetchUserById(Number(input)));
    }
  };

  return (
    <div style={{ border: '1px solid', padding: 16, minWidth: 260 }}>
      <h3>Users</h3>
      <form onSubmit={handleSearch}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="User ID"
          type="number"
        />
        <button type="submit">Fetch</button>
      </form>
      {loading && <div>Loading...</div>}
      {notFound && <div>User not found</div>}
      {error && <div>{error}</div>}
      {user ? (
        <ul>
          <li key={user.id}>{user.name} - {user.email}</li>
        </ul>
      ) : (
        <ul>
          {users.map(u =>
            <li key={u.id}>{u.name} - {u.email}</li>
          )}
        </ul>
      )}
    </div>
  );
}
