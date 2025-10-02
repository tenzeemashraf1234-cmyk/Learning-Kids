import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">
      <header className="about-hero">
        <h1>👩‍🏫 About Kids Learning</h1>
        <p>Making learning fun, interactive, and creative for every child!</p>
      </header>

      <section className="about-content">
        <h2>🌈 Our Mission</h2>
        <p>
          Kids Learning is designed to help children explore alphabets, numbers,
          colors, and more through interactive and joyful activities. We believe
          learning should feel like playtime. 🎉
        </p>
      </section>

      <section className="about-values">
        <h2>💡 What We Offer</h2>
        <ul>
          <li>🔤 Easy Alphabets & Numbers</li>
          <li>🎨 Creative Colors & Shapes</li>
          <li>🧩 Puzzles & Educational Games</li>
          <li>📖 Fun Stories & Rhymes</li>
        </ul>
      </section>

      <footer className="about-footer">
        <p>🌟 Let’s make learning an adventure together!</p>
      </footer>
    </div>
  );
}

export default About;
