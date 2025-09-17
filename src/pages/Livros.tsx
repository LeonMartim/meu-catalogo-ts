import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Livro } from "../types";

export default function Livros() {
  return (
    <div>
      <h2>Livros</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.livros.map((livro: Livro) => (
          <Card key={livro.id} item={livro} />
        ))}
      </div>
    </div>
  );
}
