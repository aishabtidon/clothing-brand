// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";

export default function Home({ userName }) {
  return (
    <section className="home-hero card">
      <h1 className="hero-title">
        {/* Correct ternary */}
        Welcome {userName ? userName : "Guest"} — explore the drop
      </h1>

      <p className="muted">
        Minimal silhouettes. Everyday comfort. Premium fabrics.
        <strong> Discover</strong> our newest arrivals.
      </p>

      <div className="actions">
        <Link className="btn primary" to="/products">
          Shop the Collection
        </Link>
      </div>
    </section>
  );
}
