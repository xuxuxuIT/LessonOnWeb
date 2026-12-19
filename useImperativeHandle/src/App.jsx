import Form from "./Form";
import { useRef } from "react";
export default function App() {
  const formRef = useRef();
  return <Form ref={formRef} />;
}
