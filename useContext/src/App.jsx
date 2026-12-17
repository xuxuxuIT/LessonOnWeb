import { useState } from "react";
import Content from "./Content";
function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <div styles={{ padding: 20 }}>
      <button> Toggle theme</button>
      <Content theme={theme} />
    </div>
  );
}

export default App;
