import { useState } from "react";
import "./App.css";
import Content from "./Content";
function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  return (
    <div style={{ padding: 20 }}>
      <button onClick={toggleTheme}> Toggle theme</button>
      <Content theme={theme} />
    </div>
  );
}

export default App;
