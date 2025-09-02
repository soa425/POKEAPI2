import React, { memo, useState } from "react";
import FavoriteButton from "./FavoriteButton";

const Card = memo(({ name, id }) => {
  const [loading, setLoading] = useState(true);

  return (
    <section
      style={{
        border: "1px solid gray",
        padding: "10px",
        textAlign: "center",
        backgroundColor: "white",
        transition: "0.3s",
      }}
      className="hover:scale-105 hover:shadow-lg"
    >
      {loading && <p>이미지 로딩중...</p>}
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={name}
        onLoad={() => setLoading(false)}
      />
      <h3>{name}</h3>
      <FavoriteButton id={id} />
    </section>
  );
});

export default Card;
