export default function Footer() {
  const date = new Date();
  const year = date.getFullYear();

  return (
      <footer className="star-wars-text">Mad Muffin Man Design © {year}</footer>
  );
}

