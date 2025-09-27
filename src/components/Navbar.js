// src/components/Navbar.js
import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ isLoggedIn, userName }) {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link to="/" className="brand">
          <span className="brand-mark">NA</span>
          <span className="brand-name">North Aura</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/products" className="nav-link">
            Products
          </NavLink>
          <NavLink to="/interest" className="nav-link">
            Interest
          </NavLink>
          <NavLink to="/profile" className="nav-link">
            Profile
          </NavLink>
          <NavLink to="/legal" className="nav-link">
            Legal
          </NavLink>
        </nav>

        <div className="nav-meta">
          {isLoggedIn ? (
            <span className="pill">Hi, {userName}</span>
          ) : (
            <button className="btn btn-outline">Sign in</button>
          )}
        </div>
      </div>
    </header>
  );
}
