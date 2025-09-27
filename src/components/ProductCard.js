// src/components/ProductCard.js
import React from "react";

export default function ProductCard({ name, price, description, image }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} className="product-image" />
      <div className="product-body">
        <h3>{name}</h3>
        <p className="product-price">{price}</p>
        <p className="product-desc">{description}</p>
        <button className="btn">Add to Cart</button>
      </div>
    </article>
  );
}
