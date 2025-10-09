import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { start, pause, reset, tick } from './timerSlice';

export default function TimerCard() {
  const { seconds, isRunning } = useAppSelector(state => state.timer);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(interval);
  }, [isRunning, dispatch]);

  return (
    <div style={{ border: '1px solid', padding: 16 }}>
      <h3>Timer</h3>
      <div>{seconds}s</div>
      <button onClick={() => dispatch(start())}>Start</button>
      <button onClick={() => dispatch(pause())}>Pause</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
