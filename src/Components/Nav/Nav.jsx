import React from "react";
import { NavLink } from "react-router-dom";
import "./Nav.css";

function Nav() {
  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="logo-container">
          <img className="logo-img" src="/Images/logo.png" alt="Kids Learning Logo" />
          <h2 className="logo-text">Kids Learning </h2>
        </div>
        {/* Search Bar */}
        <input
          type="text"
          className="search-bar"
          placeholder="Search..."
        />
        {/* Navigation Links */}
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
            Contact
          </NavLink>
          <NavLink to="/stories" className={({ isActive }) => (isActive ? "active" : "")}>
            Stories
          </NavLink>
          <NavLink to="/games" className={({ isActive }) => (isActive ? "active" : "")}>
            Games
          </NavLink>
        </nav>
        {/* Auth Buttons */}
        <div className="auth-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </div>
    </header>
  );
}

export default Nav;