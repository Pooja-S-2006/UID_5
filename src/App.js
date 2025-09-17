import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <h1>Counter App</h1>
        <div className="counter-display">
          <span className="counter-value">{count}</span>
        </div>
        <div className="button-group">
          <button className="counter-btn decrement" onClick={decrement}>
            -
          </button>
          <button className="counter-btn reset" onClick={reset}>
            Reset
          </button>
          <button className="counter-btn increment" onClick={increment}>
            +
          </button>
        </div>
        <div className="counter-info">
          <p>Click the buttons to increment, decrement, or reset the counter!</p>
        </div>
      </div>
    </div>
  );
}

export default App;
