import type { DataItem } from "../types";
import { useFavorites } from "../context/FavoritesContext";
import { FavoriteButton } from "./FavoriteButton";

interface CardProps {
  item: DataItem;
}

export default function Card({ item }: CardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();

  // Identifica o tipo pelo nome da chave presente
  const renderContent = () => {
    if ("especie" in item) {
      return (
        <>
          <p>Espécie: {item.especie}</p>
          <img src={item.imagem} alt={item.nome} width={200} />
        </>
      );
    } else if ("autor" in item) {
      return (
        <>
          <p>Autor: {item.autor}</p>
          <p>Ano: {item.ano}</p>
          <img src={item.capa} alt={item.titulo} width={200} />
        </>
      );
    } else if ("area" in item) {
      return (
        <>
          <p>Área: {item.area}</p>
          <p>Nascimento: {item.nascimento}</p>
          <img src={item.foto} alt={item.nome} width={200} />
        </>
      );
    }
  };

  return (
    <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "1rem",
    padding: "1rem"
  }}>
      <div style={{ display: "flex", flexDirection: "row"}}>
        {"nome" in item && <h3>{item.nome}</h3>}
        <FavoriteButton
        isFavorite={isFavorite(item)}
        onClick={() => toggleFavorite(item)}/>
        </div>
      {"titulo" in item && <h3>{item.titulo}</h3>}

      {renderContent()}

    </div>
  );
}
