import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { logout } from '../auth/authSlice';
import CounterCard from '../counter/CounterCard';
import TimerCard from '../timer/TimerCard';
import NotesCard from '../notes/NotesCard';
import UsersCard from '../users/UserCard';

export default function Dashboard() {
  const username = useAppSelector(state => state.auth.username);
  const dispatch = useAppDispatch();

  return (
    <div>
      <header>
        <span>Hello, {username}!</span>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </header>
      <main style={{ display: 'flex', gap: 16 }}>
        <CounterCard />
        <TimerCard />
        <NotesCard />
        <UsersCard />
      </main>
    </div>
  );
}
