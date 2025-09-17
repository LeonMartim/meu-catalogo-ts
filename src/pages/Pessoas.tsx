import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Pessoa } from "../types";

export default function Pessoas() {
  return (
    <div>
      <h2>Pessoas</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.pessoas.map((pessoa: Pessoa) => (
          <Card key={pessoa.id} item={pessoa} />
        ))}
      </div>
    </div>
  );
}
