import { ThemeContext } from "./App";
import { useContext } from "react";
export default function Paragraph() {
  const theme = useContext(ThemeContext);
  return (
    <p className={theme}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum,
      architecto.
    </p>
  );
}
