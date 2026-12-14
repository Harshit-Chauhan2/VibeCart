
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">My Profile</h1>
        <p className="section-subtitle">
          Manage your VibeCart account.
        </p>

        <div className="auth-container">
          <h2>Account Information</h2>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Account Type:</strong> {user?.role}</p>

          <button
            className="primary-btn"
            onClick={handleLogout}
            style={{ marginTop: "20px" }}
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
};

export default Profile;
