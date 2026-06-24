import { useState, useEffect } from "react";

function TimerWidget() {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    if (seconds === 0) {
      setRunning(false);
      alert("Time is up!");
    }

    return () => clearInterval(timer);
  }, [running, seconds]);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h2>{seconds}</h2>

      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginTop: "10px",
        }}
      >
        <button onClick={() => setRunning(true)}>
          Start
        </button>

        <button onClick={() => setRunning(false)}>
          Pause
        </button>

        <button
          onClick={() => {
            setSeconds(60);
            setRunning(false);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default TimerWidget;