
import { useState } from "react";
import products from "../data/products";

import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/Collections.css";

function Collections() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;

    const matchesSearch =
      item.name
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <section className="collection-hero">
        <h1>Our Exclusive Collection</h1>
        <p>
          Discover timeless luxury jewellery
        </p>
      </section>

      <section className="collection-controls">

        <input
          type="text"
          placeholder="Search Jewellery..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="filter-buttons">

          <button
            onClick={() => setCategory("All")}
          >
            All
          </button>

          <button
            onClick={() => setCategory("Rings")}
          >
            Rings
          </button>

          <button
            onClick={() => setCategory("Necklaces")}
          >
            Necklaces
          </button>

          <button
            onClick={() => setCategory("Earrings")}
          >
            Earrings
          </button>

          <button
            onClick={() => setCategory("Bracelets")}
          >
            Bracelets
          </button>

        </div>

      </section>

      <section className="collections-grid">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            rating={product.rating}
          />
        ))}

      </section>

      <Footer />
    </>
  );
}

export default Collections;