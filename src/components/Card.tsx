import type { DataItem } from "../types";
import { useFavorites } from "../context/FavoritesContext";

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
    <div style={{ border: "1px solid gray", padding: "1rem", margin: "0.5rem" }}>
      {"nome" in item && <h3>{item.nome}</h3>}
      {"titulo" in item && <h3>{item.titulo}</h3>}

      {renderContent()}

      <button onClick={() => toggleFavorite(item)}>
        {isFavorite(item) ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
      </button>
    </div>
  );
}
