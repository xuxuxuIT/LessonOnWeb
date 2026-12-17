import { useState, createContext } from "react";
import "./App.css";
import Content from "./Content";

// ThemeContext nay se tra ve Provider va Consumer
export const ThemeContext = createContext();
function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ padding: 20 }}>
        <button onClick={toggleTheme}> Toggle theme</button>
        <Content />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
