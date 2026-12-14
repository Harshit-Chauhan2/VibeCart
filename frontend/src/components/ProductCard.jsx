
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();

  const wished = isWishlisted(product._id);

  return (
    <div className="product-card">
      <div className="product-card-image">
        <Link to={`/product/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

        <button
          className={`wishlist-btn ${wished ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            size={19}
            fill={wished ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-card-info">
        <p className="product-category">{product.category}</p>

        <Link to={`/product/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="product-card-bottom">
          <div>
            <strong>
              ₹{product.price.toLocaleString("en-IN")}
            </strong>
            {product.oldPrice && (
              <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
            )}
          </div>

          <Link
            to={`/product/${product._id}`}
            className="product-cart-link"
            aria-label="View product"
          >
            <ShoppingBag size={19} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
