import React from "react";
import { useState } from "react";
// import "../cssfiles/counter.css";


const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div >
        
      <div className="container">
        
        <h1>Count: {count}</h1>
      </div>
      <div className="btn-container">
      <button  className="btn" onClick={increment}>Increment</button>
      <button  className="btn" onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
};

export default Counter;
