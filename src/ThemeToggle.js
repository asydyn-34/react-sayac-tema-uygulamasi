import React from "react";

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <button onClick={toggleTheme}>
        Tema Değiştir (Şu an: {theme === "light" ? "Açık" : "Koyu"})
      </button>
    </div>
  );
}

export default ThemeToggle;
