import React, { useState } from "react";

function ShapesGame() {
  const [selected, setSelected] = useState(null);

  const shapes = [
    { name: "Circle", img: "/Images/circle.jpg" },
    { name: "Square", img: "/Images/sqr.jpg" },
    { name: "Triangle", img: "/Images/tri.png" },
    { name: "Rectangle", img: "/Images/rec.png" },
    { name: "Star", img: "/Images/star.jpg" },
    { name: "Heart", img: "/Images/str.jpg" },
    { name: "Oval", img: "/Images/oval.png" },
    { name: "Diamond", img: "/Images/dim.jpg" },
  ];

  const handleSelect = (shape) => {
    setSelected(shape);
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
      <h1 style={{ fontSize: "2rem", color: "#e490c5ff" }}>Shapes Explorer 🔷</h1>
      <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
        Click a shape to learn its name!
      </p>

      {/* Shapes Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        {shapes.map((shape) => (
          <button
            key={shape.name}
            onClick={() => handleSelect(shape)}
            style={{
              padding: "20px",
              fontSize: "1rem",
              borderRadius: "12px",
              border: "2px solid #e1c0d4ff",
              backgroundColor: "#eee3aaff",
              color: "#7e225bff",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#d45689ff";
              e.target.style.color = "#fff";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#fff";
              e.target.style.color = "#333";
            }}
          >
            {shape.name}
          </button>
        ))}
      </div>

      {/* Selected Shape Display */}
      {selected && (
        <div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
            {selected.name}
          </h2>
          <img
            src={selected.img}
            alt={selected.name}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "contain",
              marginTop: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default ShapesGame;
