import { useState, useRef } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const timerRef = useRef(null);
  const indexRef = useRef(0);

  const startTyping = () => {
    if (!input) return;

    clearInterval(timerRef.current);
    setOutput("");
    indexRef.current = 0;

    timerRef.current = setInterval(() => {
      setOutput((prev) => {
        if (indexRef.current < input.length) {
          const char = input[indexRef.current];
          indexRef.current += 1;
          return prev + char;
        } else {
          clearInterval(timerRef.current);
          return prev;
        }
      });
    }, 100);
  };

  const stopTyping = () => {
    clearInterval(timerRef.current);
  };

  return (
    <div className="container">
      <h1>Typing Animation</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />

      <div className="btns">
        <button onClick={startTyping}>Animate</button>
        <button onClick={stopTyping}>Stop</button>
      </div>

      <h2>{output}</h2>
    </div>
  );
}