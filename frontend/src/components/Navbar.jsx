
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Heart,
  Menu,
  LogOut,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { cartCount, clearCart } = useCart();
  const { wishlist, clearWishlist } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    clearCart();
    clearWishlist();
    
    logout();
    
    setMenuOpen(false);
    setSearchOpen(false);
    
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      toast.info("Please enter a product name.");
      return;
    }

    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setSearchQuery("");
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container container">
        <Link to="/" className="logo">
          Vibe<span>Cart.</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <Menu size={24} />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>

        <div className="nav-actions">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
            type="button"
          >
            {searchOpen ? <X /> : <Search />}
          </button>

          <Link to="/wishlist" className="nav-icon-badge" aria-label="Wishlist">
            <Heart />
            {wishlist.length > 0 && (
              <span className="nav-count">{wishlist.length}</span>
            )}
          </Link>

          <Link to="/cart" className="nav-icon-badge" aria-label="Shopping cart">
            <ShoppingBag />
            {cartCount > 0 && (
              <span className="nav-count">{cartCount}</span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="nav-user">
                <User size={17} />
                <span>{user.name}</span>
              </Link>

              {user?.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="nav-user"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin Dashboard
                </Link>
              )}

              <Link
                to="/my-orders"
                className="nav-user"
                onClick={() => setMenuOpen(false)}
              >
                My Orders
              </Link>

              <button
                className="nav-logout"
                onClick={handleLogout}
                aria-label="Logout"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="login-btn"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {searchOpen && (
        <form className="navbar-search-form" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />

          <button type="submit" aria-label="Submit search">
            <Search size={20} />
          </button>
        </form>
      )}
    </header>
  );
}
