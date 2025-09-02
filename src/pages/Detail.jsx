import { useParams } from "react-router-dom";
import pokemons from "../data/pokemonData.js";
import FlipCard from "../components/FlipCard.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";

export default function Detail() {
  const { id } = useParams();
  const pokemon = pokemons.find(p => p.id === parseInt(id));

  if (!pokemon) return <p>포켓몬이 없습니다.</p>;

  return (
    <div className="max-w-md mx-auto bg-white p-4 shadow mt-4">
      <h2 className="text-xl font-bold">{pokemon.name}</h2>
      <FlipCard front={pokemon.frontImg} back={pokemon.backImg} />
      <FavoriteButton pokemonId={pokemon.id} />
    </div>
  );
}
