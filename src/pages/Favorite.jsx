import { useSelector } from "react-redux";
import { selectFavoriteIds } from "../slices/favoriteSlice.js";
import pokemons from "../data/pokemonData.js";
import FlipCard from "../components/FlipCard.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";
import { useNavigate } from "react-router-dom";

export default function Favorite() {
  const favoriteIds = useSelector(selectFavoriteIds);
  const navigate = useNavigate();
  const favoritePokemons = pokemons.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="grid grid-cols-4 gap-4">
      {favoritePokemons.map(p => (
        <div
          key={p.id}
          className="bg-white p-2 shadow hover:scale-105 transition transform cursor-pointer"
          onClick={() => navigate(`/detail/${p.id}`)}
        >
          <FlipCard front={p.frontImg} back={p.backImg} />
          <div className="flex justify-between items-center mt-2">
            <span>{p.name}</span>
            <FavoriteButton pokemonId={p.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
