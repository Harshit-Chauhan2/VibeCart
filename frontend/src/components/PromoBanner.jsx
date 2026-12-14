
import { Link } from "react-router-dom";
import "./PromoBanner.css";

export default function PromoBanner() {
  return (
    <section className="promo-section">
      <div className="container">
        <div className="promo-banner">

          <div className="promo-content">
            <span>LIMITED COLLECTION</span>

            <h2>
              A little more style.
              <br />
              A lot more you.
            </h2>

            <p>
              Discover your next favourite thing
              with our exclusive collection.
            </p>

            <Link to="/shop" className="promo-btn">
              Explore Now →
            </Link>
          </div>

          <div className="promo-decoration">
            <span>V</span>
          </div>

        </div>
      </div>
    </section>
  );
}
