import React, { useState } from "react";
import Counter from "./Counter";
import ThemeToggle from "./ThemeToggle";
import './App.css';

function App() {
  const [theme, setTheme] = useState("light"); 

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const appStyle = {
    backgroundColor: theme === "light" ? "#f9f9f9" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
    padding: "20px",
    transition: "all 0.3s ease"
  };

  return (
    <div style={appStyle}>
      <h1 style={{ textAlign: "center" }}>Sayaç ve Tema Uygulaması</h1>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <Counter theme={theme} />
    </div>
  );
}

export default App;
