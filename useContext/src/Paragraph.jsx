export default function Paragraph({ theme }) {
  console.log(theme);
  return (
    <p className={theme}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum,
      architecto.
    </p>
  );
}
