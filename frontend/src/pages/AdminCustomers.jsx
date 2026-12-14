import "./AdminCustomers.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Users, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const AdminCustomers = () => {
  const { token } = useAuth();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/admin/customers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCustomers(response.data.customers || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchCustomers();
  }, [token]);

  return (
    <section className="section admin-customers-page">
      <div className="container">
        <div className="admin-customers-heading">
          <div>
            <h1 className="section-title">
              Manage Customers
            </h1>
            <p className="section-subtitle">
              View all registered VibeCart customers.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={fetchCustomers}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="admin-customers-card">
          <div className="admin-customers-card-heading">
            <Users size={22} />
            <h2>All Customers ({customers.length})</h2>
          </div>

          {loading ? (
            <p className="admin-customers-message">
              Loading customers...
            </p>
          ) : customers.length === 0 ? (
            <p className="admin-customers-message">
              No customers found.
            </p>
          ) : (
            <div className="admin-customers-table-wrapper">
              <table className="admin-customers-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer._id}>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>
                        <span className="customer-role">
                          {customer.role}
                        </span>
                      </td>
                      <td>
                        {customer.createdAt
                          ? new Date(
                              customer.createdAt
                            ).toLocaleDateString("en-IN")
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminCustomers;
