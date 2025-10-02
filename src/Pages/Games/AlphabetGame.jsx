import React, { useState } from "react";

function AlphabetGame() {
  const [selected, setSelected] = useState(null);

  const letters = [
    { letter: "A", word: "Apple", img: "/Images/apple.jpg" },
    { letter: "B", word: "Ball", img: "/Images/ball.webp" },
    { letter: "C", word: "Cat", img: "/Images/cat.jpg" },
    { letter: "D", word: "Dog", img: "/Images/dog.jpg" },
    { letter: "E", word: "Elephant", img: "/Images/elephant.jpeg" },
    { letter: "F", word: "Frog", img: "/Images/F.jpg" },
    { letter: "G", word: "Goat", img: "/Images/G.jpg" },
    { letter: "H", word: "Horse", img: "/Images/H.jpg" },
    { letter: "I", word: "Ice", img: "/Images/I.jpg" },
    { letter: "J", word: "Jug", img: "/Images/J.avif" },
    { letter: "K", word: "Kite", img: "/Images/K.jpg" },
    { letter: "L", word: "Lion", img: "/Images/L.webp" },
    { letter: "M", word: "Monkey", img: "/Images/M.png" },
    { letter: "N", word: "Nest", img: "/Images/N.jpg" },
    { letter: "O", word: "Owl", img: "/Images/owl.jpg" },
    { letter: "P", word: "Panda", img: "/Images/panda.jpg" },
    { letter: "Q", word: "Quail", img: "/Images/quail.jpg" },
    { letter: "R", word: "Rose", img: "/Images/rose.webp" },
    { letter: "S", word: "Sun", img: "/Images/sun.jpg" },
    { letter: "T", word: "Tree", img: "/Images/rtee.jpg" },
    { letter: "U", word: "Umbrella", img: "/Images/umb.jpg" },
    { letter: "V", word: "Victory", img: "/Images/vec.jpg" },
    { letter: "W", word: "Watch", img: "/Images/wat.jpg" },
    { letter: "X", word: "Xylophone", img: "/Images/x.jpg" },
    { letter: "Y", word: "Yak", img: "/Images/yak.png" },
    { letter: "Z", word: "Zebra", img: "/Images/zebra.jpg" },
  ];

  const handleSelect = (item) => {
    setSelected(item);
  };

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ fontSize: "2rem", color: "#ff7043" }}>Alphabet Match 🔤</h1>
      <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
        Click a letter to see its word!
      </p>

      {/* Letters Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))",
          gap: "12px",
          marginBottom: "30px",
        }}
      >
        {letters.map((item) => (
          <button
            key={item.letter}
            onClick={() => handleSelect(item)}
            style={{
              padding: "15px",
              fontSize: "1.2rem",
              borderRadius: "10px",
              border: "2px solid #ff7043",
              backgroundColor: "#fff",
              color: "#333",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "#ff7043",
              e.target.style.color = "#fff")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "#fff",
              e.target.style.color = "#333")
            }
          >
            {item.letter}
          </button>
        ))}
      </div>

      {/* Selected Word Display */}
      {selected && (
        <div style={{ marginTop: "20px" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
            {selected.letter} for {selected.word}
          </h2>
          <img
            src={selected.img}
            alt={`${selected.word}`}
            style={{
              width: "100%",
              maxWidth: "300px",
              height: "auto",
              borderRadius: "12px",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default AlphabetGame;
