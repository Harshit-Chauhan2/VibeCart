
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import {
  Users,
  Package,
  ShoppingBag,
  IndianRupee,
} from "lucide-react";
import { toast } from "react-toastify";
import "./AdminDashboard.css";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const { token, user } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/admin/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.success) {
          setStats(response.data.stats);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token && user?.role === "admin") {
      fetchStats();
    } else {
      setLoading(false);
    }
  }, [token, user]);

  const dashboardCards = [
    {
      title: "Total Customers",
      value: stats.totalUsers,
      icon: Users,
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
    },
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
  ];

  if (user?.role !== "admin") {
    return (
      <section className="section">
        <div className="container">
          <h2>Access Denied</h2>
          <p>Admin privileges are required.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section admin-dashboard">
      <div className="container">
        <div className="admin-heading">
          <div>
            <h1 className="section-title">Admin Dashboard</h1>
            <p className="section-subtitle">
              Welcome back, {user.name}!
            </p>
          </div>

          <span className="admin-badge">Administrator</span>
        </div>

        <div className="admin-management-section">
          <h2>Manage Your Store</h2>
          <p>
            Control products, customers and store operations from here.
          </p>

          <div className="admin-management-actions">
            <Link to="/admin/products" className="primary-btn">
              <Package size={17} />
              Manage Products
            </Link>

            <Link to="/admin/customers" className="primary-btn">
              <Users size={17} />
              Manage Customers
            </Link>

            <Link to="/admin/orders" className="primary-btn">
              <ShoppingBag size={17} />
              Manage Orders
            </Link>
          </div>
        </div>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : (
          <div className="admin-stats-grid">
            {dashboardCards.map((card) => {
              const Icon = card.icon;

              return (
                <div className="admin-stat-card" key={card.title}>
                  <div className="admin-stat-icon">
                    <Icon size={25} />
                  </div>

                  <div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="admin-welcome-card">
          <h2>VibeCart Management</h2>
          <p>
            Manage your products, customers and orders
            from one place.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
