import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Livro } from "../types";

export default function Livros() {
  return (
    <div>
      <h1 style={{ margin: "2.7rem", color: "#b1d51fff" }} >Livros</h1>
      <div style={{ display: "flex", flexWrap: "wrap", margin: "2rem"}}>
        {data.livros.map((livro: Livro) => (
          <Card key={livro.id} item={livro} />
        ))}
      </div>
    </div>
  );
}
