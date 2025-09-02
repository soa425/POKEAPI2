import { useSelector, useDispatch } from "react-redux";
import { addToFavorite, removeFromFavorite, selectFavoriteIds } from "../slices/favoriteSlice.js";

export default function FavoriteButton({ pokemonId }) {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);
  const isFavorite = favoriteIds.includes(pokemonId);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    if (isFavorite) dispatch(removeFromFavorite(pokemonId));
    else dispatch(addToFavorite(pokemonId));
  };

  return (
    <button onClick={toggleFavorite} className="ml-2">
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}
