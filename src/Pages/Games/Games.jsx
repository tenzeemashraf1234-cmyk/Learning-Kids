import React from "react";
import { Link } from "react-router-dom";
import "./Games.css";

function Games() {
  const gamesData = [
    { id: "alphabet", title: "Alphabet Match", image: "/Images/alpha.jpeg" },
    { id: "numbers", title: "Number Match", image: "/Images/Num.jpeg", description: "Count and match numbers!" },
    { id: "shapes", title: "Shape Explorer", image: "/Images/shape.jpeg", description: "Discover shapes and colors!" },
    { id: "animal-quiz", title: "Animal Quiz", image: "/Images/animal.jpeg", description: "Guess the animals!" },
  ];

  return (
    <div className="games">
      <h1>Fun Games 🎮</h1>
      <div className="games-grid">
        {gamesData.map((game) => (
          <Link to={`/games/${game.id}`} key={game.id} className="game-card">
            <img src={game.image} alt={game.title} className="game-image" />
            <h3>{game.title}</h3>
            <p>{game.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Games;