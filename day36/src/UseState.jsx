import { useState } from "react";

function expensiveLogic(n) {
  let i = 0;
  while (i < n) {
    i++;
  }
  return i;
}

// 1. Neu co gia tri cu the thi dat luon vao useState
//2. Neu phai thuc hien logic thi dung ham callback
function UseState() {
  const [counter, setCounter] = useState(0);
  //   const [value, setValue] = useState(() => expensiveLogic(3e9));
  //   console.log(value);
  return (
    <button onClick={() => setCounter(counter + 1)}>
      Counter is {counter}
    </button>
  );
}

export default UseState;
//1.setCounter(counter+1)
//2.setCounter(() => counter+1)
//3.setCounter((prev) => prev+1)
