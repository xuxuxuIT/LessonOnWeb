import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const expensiveCalculation = () => {
    console.log("Calculating...");

    let total = 0;

    for (let i = 0; i < 1000000000; i++) {
      total += i;
    }

    return total;
  };

  const result = expensiveCalculation();

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input value={name} onChange={(e) => setName(e.target.value)} />

      <h2>{result}</h2>
    </div>
  );
}

export default App;
