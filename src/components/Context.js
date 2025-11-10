// import React, { createContext, useContext, useState } from "react";

// const Context = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light")
//   const [color, setColor] = useState("#4f46e5"); 

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   const changeColor = (newColor) => {
//     setColor(newColor);
//   };

//   return (
//     <Context.Provider value={{ theme, color, toggleTheme, changeColor }}>
//       <div className={app-container ${theme}} style={{ "--theme-color": color }}>
//        {children}
      
//     </Context.Provider>
//   );
// };


// export const useTheme = () => 
// useContext(Context);