
import { Target, Eye, Heart, ShieldCheck, Truck, Headphones } from "lucide-react";
import "./About.css";

const About = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Quality Products",
      description: "We focus on offering carefully selected products for everyday needs.",
    },
    {
      icon: Truck,
      title: "Reliable Shopping",
      description: "Enjoy a simple and convenient shopping experience.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "We value our customers and aim to make every experience better.",
    },
  ];

  return (
    <section className="section about-page">
      <div className="container">
        <div className="about-hero">
          <span className="about-label">GET TO KNOW US</span>
          <h1>Welcome to <span>VibeCart</span></h1>
          <p>
            Your style, your choice, your vibe. Discover a convenient
            shopping experience with products selected for your lifestyle.
          </p>
        </div>

        <div className="about-story">
          <h2 className="section-title">Our Story</h2>
          <p>
            VibeCart is a modern e-commerce platform created to make
            online shopping simple, enjoyable and accessible.
            From fashion and electronics to accessories and home
            essentials, we bring different shopping categories together
            in one place.
          </p>
        </div>

        <div className="about-values">
          <div className="about-value-card">
            <Target size={32} />
            <h2>Our Mission</h2>
            <p>
              To provide a smooth, user-friendly and convenient
              online shopping experience.
            </p>
          </div>

          <div className="about-value-card">
            <Eye size={32} />
            <h2>Our Vision</h2>
            <p>
              To build a trusted shopping destination that puts
              customers and their needs first.
            </p>
          </div>
        </div>

        <div className="about-features">
          <h2 className="section-title">Why Choose VibeCart?</h2>

          <div className="about-features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="about-feature-card" key={feature.title}>
                  <Icon size={30} />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="about-bottom">
          <Heart size={22} />
          <h2>Shop Your Vibe. Live Your Style.</h2>
          <p>Thank you for being a part of VibeCart.</p>
        </div>
      </div>
    </section>
  );
};

export default About;
