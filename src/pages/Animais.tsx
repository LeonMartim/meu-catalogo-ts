import data from "../assets/dados.json";
import Card from "../components/Card";
import type { Animal } from "../types";

export default function Animais() {
  return (
    <div>
      <h2>Animais</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.animais.map((animal: Animal) => (
          <Card key={animal.id} item={animal} />
        ))}
      </div>
    </div>
  );
}
