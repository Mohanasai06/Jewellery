import ProductCard from "./ProductCard";

import products from "../data/products";

function Products() {
  return (
    <section className="products">

      <h2>Best Sellers</h2>

      <div className="products-grid">

        {products.map((item) => (
          <ProductCard
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
            rating={item.rating}
          />
        ))}

      </div>

    </section>
  );
}

export default Products;