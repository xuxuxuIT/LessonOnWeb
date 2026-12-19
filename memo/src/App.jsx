import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const expensiveCalculation = () => {
    console.log("Calculating...");
  };

  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }
  return total;
}
