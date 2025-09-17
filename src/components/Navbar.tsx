import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#eee" }}>
      <Link to="/animais">Animais</Link>
      <Link to="/livros">Livros</Link>
      <Link to="/pessoas">Pessoas</Link>
      <Link to="/favoritos">Favoritos</Link>
    </nav>
  );
}
