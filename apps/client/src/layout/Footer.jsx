export default function Footer() {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <>
      <footer>Mad Muffin Man Design © {year}</footer>
    </>
  );
}

