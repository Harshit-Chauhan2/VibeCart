import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import "./ProductDetails.css";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
        setError("");
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="container section">Loading...</div>;

  if (error || !product) {
    return (
      <div className="container section">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <p className="product-category">{product.category}</p>

          <h1>{product.name}</h1>

          <p>⭐ {product.rating} / 5</p>

          <h2>₹{product.price.toLocaleString("en-IN")}</h2>

          {product.oldPrice && (
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          )}

          <p>{product.description}</p>

          <p>
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of stock"}
          </p>

          <button
            className="primary-btn"
            disabled={product.stock <= 0}
            onClick={() => {
              addToCart(product, 1);
              alert("Product added to cart!");
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;