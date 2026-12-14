
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">

        <div className="hero-text">
          <span className="hero-tag">
            ✦ DISCOVER YOUR STYLE
          </span>

          <h1>
            Shopping that
            <br />
            matches your <span>vibe.</span>
          </h1>

          <p>
            Discover something extraordinary.
            Explore our latest collection of
            handpicked products made for you.
          </p>

          <Link to="/shop" className="hero-btn">
            Shop Now <ArrowRight size={19} />
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern fashion shopping collection"
          />
          <div className="floating-card">
            <span>NEW COLLECTION</span>
            <h3>Fresh Finds</h3>
            <p>Made for your vibe.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
