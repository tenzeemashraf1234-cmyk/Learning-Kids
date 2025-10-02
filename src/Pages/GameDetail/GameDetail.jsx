import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./GameDetail.css";

const gamesData = [
  {
    id: "alphabet",
    title: "Alphabet Match 🔤",
    description: "Match letters with their correct pictures.",
    img: "/Images/alphabet.png",
  },
  {
    id: "numbers",
    title: "Number Puzzle 🔢",
    description: "Arrange numbers in order.",
    img: "/Images/numbers.png",
  },
  {
    id: "shapes",
    title: "Shape Explorer 🎨",
    description: "Identify shapes and colors.",
    img: "/Images/shapes.png",
  },
];

function GameDetail() {
  const { id } = useParams();
  const game = gamesData.find((g) => g.id === id);
  const [matches, setMatches] = useState({});

  if (!game) return <div className="game-detail-page"><h2>Game not found!</h2></div>;

  const items = [
    { letter: "A", picture: "🍎" },
    { letter: "B", picture: "🍌" },
    { letter: "C", picture: "🍪" },
    { letter: "D", picture: "🐶" },
    { letter: "E", picture: "🐱" },
  ];

  const handleDragStart = (e, letter) => {
    e.dataTransfer.setData("text/plain", letter);
  };

  const handleDrop = (e, expectedLetter) => {
    e.preventDefault();
    const draggedLetter = e.dataTransfer.getData("text/plain");
    if (draggedLetter === expectedLetter) {
      setMatches((prev) => ({ ...prev, [draggedLetter]: true }));
    }
  };

  const allMatched = items.every((item) => matches[item.letter]);

  return (
    <div className="game-detail-page">
      <h1>{game.title}</h1>
      <p>{game.description}</p>
      {game.id === "alphabet" ? (
        <div className="alphabet-game">
          <h2>Drag the Letters to Match the Pictures!</h2>
          {allMatched && (
            <h3 className="win-message">🎉 Great job! You matched all the letters! 🎉</h3>
          )}
          <div className="letters">
            {items.map((item) => (
              <div
                key={item.letter}
                className={`letter-card ${matches[item.letter] ? "matched" : ""}`}
                draggable={!matches[item.letter]}
                onDragStart={(e) => handleDragStart(e, item.letter)}
                role="button"
                aria-label={`Drag letter ${item.letter} to its matching picture`}
              >
                {item.letter}
              </div>
            ))}
          </div>
          <div className="pictures">
            {items.map((item) => (
              <div
                key={item.picture}
                className="picture-card"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, item.letter)}
                role="region"
                aria-label={`Drop zone for letter ${item.letter}`}
              >
                {matches[item.letter] ? "✅" : item.picture}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="coming-soon">
          <h3>🚧 This game is coming soon!</h3>
          <img src={game.img} alt={`${game.title} preview`} />
          <p>{game.description}</p>
        </div>
      )}
    </div>
  );
}

export default GameDetail;