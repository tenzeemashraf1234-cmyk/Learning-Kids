import React, { useState } from "react";
import "./Numbers.css";

function NumbersGame() {
  const [selected, setSelected] = useState(null);

  const numbers = [
    { number: "1", word: "One", img: "/Images/1.jpg" },
    { number: "2", word: "Two", img: "/Images/2.webp" },
    { number: "3", word: "Three", img: "/Images/3.jpg" },
    { number: "4", word: "Four", img: "/Images/4.jpg" },
    { number: "5", word: "Five", img: "/Images/5.jpg" },
    { number: "6", word: "Six", img: "/Images/6.webp" },
    { number: "7", word: "Seven", img: "/Images/7.jpg" },
    { number: "8", word: "Eight", img: "/Images/8.jpg" },
    { number: "9", word: "Nine", img: "/Images/9.jpg" },
    { number: "10", word: "Ten", img: "/Images/10.jpg" },
  ];

  const handleSelect = (item) => {
    setSelected(item);
  };

  return (
    <div className="numbers-game">
      <h1>Number Match 🔢</h1>
      <p>Click a number to see its word!</p>
      <div className="numbers-grid">
        {numbers.map((item) => (
          <button
            key={item.number}
            onClick={() => handleSelect(item)}
            className="number-button"
            aria-label={`Show ${item.word} for number ${item.number}`}
          >
            {item.number}
          </button>
        ))}
      </div>
      {selected && (
        <div className="selected-display">
          <h2>
            {selected.number} is {selected.word}
          </h2>
          <img
            src={selected.img}
            alt={`Illustration of ${selected.word} for number ${selected.number}`}
            className="selected-image"
          />
        </div>
      )}
    </div>
  );
}

export default NumbersGame;