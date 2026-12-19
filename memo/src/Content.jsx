import { memo } from "react";

function Content({ count }) {
  console.log("re-render");
  return <h2>Xin chao {count}</h2>;
}

export default memo(Content);
