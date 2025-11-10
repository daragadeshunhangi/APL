import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // "light" or "dark"
  const [color, setColor] = useState("#4f46e5"); // default accent color

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const changeColor = (newColor) => {
    setColor(newColor);
  };

  return (
    <ThemeContext.Provider value={{ theme, color, toggleTheme, changeColor }}>
      {/* ✅ fixed div and template literal */}
      <div>
        className={`app-container ${theme}`}
        style={{ "--theme-color": color }}
      
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
