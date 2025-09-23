import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Favoritos() {
  const { favorites } = useFavorites();

  return (
    <div>
      <h1 style={{ margin: "2.7rem", color: "#b1d51fff" }} >Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Nenhum item favoritado.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", margin: "2rem" }}>
          {favorites.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

