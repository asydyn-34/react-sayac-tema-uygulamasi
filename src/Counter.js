import React, { useState } from "react";

function Counter({ theme }) { 
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  
  const buttonStyle = {
    backgroundColor: theme === "light" ? "#007bff" : "#ffa500",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.2s"
  };

  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <h2>Sayaç: {count}</h2>
      <button style={buttonStyle} onClick={increase}>Arttır</button>
      <button style={{ ...buttonStyle, margin: "0 10px" }} onClick={decrease}>Azalt</button>
      <button style={buttonStyle} onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;
