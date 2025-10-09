import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { increment, reset } from './counterSlice';

export default function CounterCard() {
  const value = useAppSelector(state => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div style={{ border: '1px solid', padding: 16 }}>
      <h3>Counter</h3>
      <div>{value}</div>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
