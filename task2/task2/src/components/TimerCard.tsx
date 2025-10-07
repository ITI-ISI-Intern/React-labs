import { useEffect, useRef, useState } from "react";

const TimerCard = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      timerRef.current = window.setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  const reset = () => setTime(0);

  return (
    <div className="card">
      <h3>Timer</h3>
      <p className="value">{time}s</p>
      <div className="btn-group">
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Pause</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default TimerCard;
