
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <section className="section wishlist-page">
      <div className="container">
        <h1 className="section-title">My Wishlist</h1>
        <p className="section-subtitle">
          Your favourite products, all in one place.
        </p>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={60} />
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favourite products here.</p>
            <Link to="/shop" className="primary-btn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {wishlist.map((product) => (
              <div className="wishlist-item" key={product._id}>
                <Link to={`/product/${product._id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="wishlist-item-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <div className="wishlist-actions">
                    <button
                      className="primary-btn"
                      disabled={product.stock <= 0}
                      onClick={() => addToCart(product, 1)}
                    >
                      <ShoppingBag size={16} />
                      Add to Cart
                    </button>

                    <button
                      className="wishlist-remove"
                      onClick={() => removeFromWishlist(product._id)}
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
