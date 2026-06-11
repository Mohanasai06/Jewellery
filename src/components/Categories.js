import CategoryCard from "./CategoryCard";

import ring from "../assets/images/ring.jpg";
import necklace from "../assets/images/necklace.jpg";
import earrings from "../assets/images/earrings.jpg";
import bracelet from "../assets/images/bracelet.jpg";

function Categories() {
  return (
    <section className="categories">

      <h2>Shop By Category</h2>

      <div className="category-grid">

        <CategoryCard
          image={ring}
          title="Rings"
        />

        <CategoryCard
          image={necklace}
          title="Necklaces"
        />

        <CategoryCard
          image={earrings}
          title="Earrings"
        />

        <CategoryCard
          image={bracelet}
          title="Bracelets"
        />

      </div>

    </section>
  );
}

export default Categories;