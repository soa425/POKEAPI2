import { useNavigate } from "react-router-dom";
import FavoriteButton from "./FavoriteButton.jsx";

export default React.memo(function PokemonCard({ pokemon, id }) {
  const navigate = useNavigate();

  return (
    <div
      className="p-4 border rounded-lg shadow-md hover:scale-105 transition cursor-pointer"
      onClick={() => navigate(`/detail/${id}`)}
    >
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={pokemon.name}
      />
      <h2 className="capitalize">{pokemon.name}</h2>
      <FavoriteButton id={id} />
    </div>
  );
})
