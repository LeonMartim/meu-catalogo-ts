import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Pessoa } from "../types";

export default function Pessoas() {
  return (
    <div>
      <h1 style={{ margin: "2.7rem", color: "#b1d51fff" }} >Pessoas</h1>
      <div style={{ display: "flex", flexWrap: "wrap", margin: "2rem" }}>
        {data.pessoas.map((pessoa: Pessoa) => (
          <Card key={pessoa.id} item={pessoa} />
        ))}
      </div>
    </div>
  );
}
