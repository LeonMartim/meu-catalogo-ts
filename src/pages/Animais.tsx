import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Animal } from "../types";

export default function Animais() {
  return (
    <div>
      <h1 style={{ margin: "2.7rem", color: "#b1d51fff" }}>Animais</h1>
      <div style={{ display: "flex", flexWrap: "wrap", margin: "2rem" }}>
        {data.animais.map((animal: Animal) => (
          <Card key={animal.id} item={animal} />
        ))}
      </div>
    </div>
  );
}
