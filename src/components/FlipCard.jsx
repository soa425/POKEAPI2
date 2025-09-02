import { useState } from "react";

export default function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="w-24 h-24 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full duration-500 transform ${
          flipped ? "rotateY-180" : ""
        } transform-style-3d`}
      >
        <img
          src={front}
          alt="front"
          className="absolute w-full h-full backface-hidden"
        />
        <img
          src={back}
          alt="back"
          className="absolute w-full h-full rotateY-180 backface-hidden"
        />
      </div>
    </div>
  );
}
