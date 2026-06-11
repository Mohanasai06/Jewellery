import { useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

function ProductCard({
  image,
  name,
  price,
  rating
}) {
  const [liked, setLiked] = useState(false);

  const toggleWishlist = () => {
    setLiked(!liked);
  };

  return (
    <div className="product-card">

      <div className="product-image">

        <img src={image} alt={name} />

        <button
          className="wishlist-btn"
          onClick={toggleWishlist}
        >
          <FaHeart color={liked ? "red" : "grey"} />
        </button>

      </div>

      <div className="product-content">

        <span className="discount-badge">
          20% OFF
        </span>

        <h3>{name}</h3>

        <p className="rating">{rating}</p>

        <h4>{price}</h4>

        <div className="product-buttons">

          <button className="quick-btn">
            Quick View
          </button>

          <button className="cart-btn">
            <FaShoppingCart />
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;