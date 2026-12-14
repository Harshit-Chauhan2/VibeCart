import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{
      background: "#241B18",
      color: "#FFF4E8",
      padding: "45px 0",
      textAlign: "center"
    }}>
      <h2 style={{ fontFamily: "Playfair Display" }}>
        Vibe<span style={{ color: "#F2A65A" }}>Cart.</span>
      </h2>

      <p style={{ margin: "15px 0", color: "#E9D8C8" }}>
        Discover something extraordinary.
      </p>

      <Link to="/" style={{ color: "#F2A65A" }}>
        Back to Home
      </Link>

      <p style={{ marginTop: "25px", fontSize: "13px" }}>
        © 2026 VibeCart. All rights reserved.
      </p>
    </footer>
  );
}