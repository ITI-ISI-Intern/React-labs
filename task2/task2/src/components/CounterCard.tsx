import { useState } from "react";

const CounterCard = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h3>Counter</h3>
      <p className="value">{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default CounterCard;
