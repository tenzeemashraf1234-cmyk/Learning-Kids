import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to Kids Learning</h1>
        <p>Where Fun Meets Education</p>
        <img
          src="https://cdn-icons-png.flaticon.com/512/201/201818.png"
          alt="Illustration of kids learning and playing"
          className="hero-img"
        />
      </header>
      {/* Learning Categories */}
      <section className="categories">
        <h2>Explore & Learn</h2>
        <div className="cards">
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/167/167755.png"
              alt="Alphabets learning icon"
            />
            <p>Alphabets</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3126/3126647.png"
              alt="Numbers learning icon"
            />
            <p>Numbers</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
              alt="Colors and shapes learning icon"
            />
            <p>Colors & Shapes</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
              alt="Puzzles and games icon"
            />
            <p>Puzzles & Games</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2922/2922561.png"
              alt="Stories and rhymes icon"
            />
            <p>Stories & Rhymes</p>
          </div>
        </div>
      </section>
      {/* Featured Section */}
      <section className="featured">
        <h2>🌟 Today’s Pick</h2>
        <div className="featured-box">
          <h3>🔤 Alphabet Fun</h3>
          <p>
            A is for Apple 🍎 <br />
            B is for Ball ⚽ <br />
            C is for Cat 🐱 <br />
            D is for Dog 🐶 <br />
            E is for Egg 🥚
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/590/590685.png"
            alt="Alphabet learning illustration"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;