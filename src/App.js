// src/App.js
import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Profile from "./pages/Profile";
import Legal from "./pages/Legal";
import InterestCalculator from "./pages/InterestCalculator";
import "./styles.css";

/**
 * App (class component, stateful)
 * - Renders Navbar and page routes
 * - Keeps shared state like login/userName and a small catalog
 */
export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: true,
      userName: "Aisha",
      products: [
        {
          id: 1,
          name: "Classic White Tee",
          price: 25,
          image:
            "https://images.unsplash.com/photo-1520975922284-9d06a69e93a7?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: 2,
          name: "Denim Jacket",
          price: 60,
          image:
            "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: 3,
          name: "Cozy Crewneck",
          price: 45,
          image:
            "https://images.unsplash.com/photo-1520975841183-5bf2aab30558?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: 4,
          name: "Black Slim Jeans",
          price: 55,
          image:
            "https://images.unsplash.com/photo-1520974735194-6a1880b20aab?q=80&w=800&auto=format&fit=crop"
        }
      ]
    };
  }

  render() {
    const { isLoggedIn, userName, products } = this.state;

    return (
      <div className="App">
        {/* Header + menu on every page */}
        <Navbar isLoggedIn={isLoggedIn} userName={userName} />

        {/* Page routes */}
        <main className="container">
          <Routes>
            {/* Only landing on the root URL */}
            <Route path="/" element={<Home userName={userName} />} />

            {/* Shop shows at least 3 products */}
            <Route path="/products" element={<Products products={products} />} />

            {/* New pages for the task */}
            <Route
              path="/profile"
              element={<Profile userName={userName} />}
            />
            <Route path="/legal" element={<Legal />} />
            <Route path="/interest" element={<InterestCalculator />} />

            {/* Optional: simple fallback */}
            <Route path="*" element={<Home userName={userName} />} />
          </Routes>
        </main>

        <footer className="site-footer">
          © {new Date().getFullYear()} North Aura — All rights reserved.
        </footer>
      </div>
    );
  }
}
