
import { Link } from "react-router-dom";
import "./Categories.css";

const categories = [
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  },
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
  }
];

export default function Categories() {
  return (
    <section className="categories section">
      <div className="container">
        <div className="category-heading">
          <div>
            <span className="eyebrow">EXPLORE COLLECTIONS</span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Find everything that matches your lifestyle.
            </p>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link to="/shop" className="category-card" key={category.name}>
              <img src={category.image} alt={category.name} />
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <span>Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
