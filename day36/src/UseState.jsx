import { useState, useEffect } from "react";

function Content() {
  useEffect(() => {
    console.log("callback useEffect is called");
  }, []);
  return <h1>Content</h1>;
}

function UseState() {
  const [counter, setCounter] = useState(0);
  const [mounted, setMounted] = useState(false);

  return (
    <div>
      {mounted && <Content />}
      <button onClick={() => setMounted(!mounted)}>Toggle</button>
      <button onClick={() => setCounter(counter + 1)}>
        counter is {counter}
      </button>
    </div>
  );
}
export default UseState;
