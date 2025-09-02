const pokemons = Array.from({ length: 151 }, (_, i) => {
  const id = i + 1;
  return {
    id,
    name: `포켓몬${id}`,
    frontImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    backImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${id}.png`
  };
});

export default pokemons;
