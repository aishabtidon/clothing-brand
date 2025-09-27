// src/pages/Products.js
import React from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div className="products">
      <h2>Featured Products</h2>
      <div className="product-grid">
        <ProductCard
          name="Classic Hoodie"
          price="$45"
          description="Comfortable cotton hoodie perfect for all seasons."
          image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
        />
        <ProductCard
          name="Denim Jacket"
          price="$65"
          description="Stylish denim jacket for casual and semi-formal looks."
          image="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"
        />
        <ProductCard
          name="Sneakers"
          price="$80"
          description="Lightweight sneakers for everyday wear."
          image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
        />
      </div>
    </div>
  );
}
