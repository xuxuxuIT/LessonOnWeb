import { memo } from "react";

function Content() {
  console.log("re-render");
  return <h2>Xin chao</h2>;
}

export default memo(Content);
