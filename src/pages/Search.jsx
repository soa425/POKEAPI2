import { useState } from "react";
import { useNavigate } from "react-router-dom";
import pokemons from "../data/pokemonData.js";
import FlipCard from "../components/FlipCard.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";

export default function Search() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = pokemons.filter(p => p.name.includes(search));

  return (
    <div>
      <input
        type="text"
        placeholder="검색..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-4 gap-4">
        {filtered.map(p => (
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
    </div>
  );
}
