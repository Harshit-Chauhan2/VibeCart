import "./AdminOrders.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { ShoppingBag, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const AdminOrders = () => {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/admin/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(response.data.orders || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to load orders."
      );
    } finally {
      setLoading(false);
    }
  };


  const handleStatusUpdate = async (orderId, orderStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/admin/orders/${orderId}/status`,
        { orderStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Order status updated successfully!");
      fetchOrders();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update order status."
      );
    }
  };


  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  return (
    <section className="section admin-orders-page">
      <div className="container">
        <div className="admin-orders-heading">
          <div>
            <h1 className="section-title">Manage Orders</h1>
            <p className="section-subtitle">
              View and manage all customer orders.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={fetchOrders}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="admin-orders-card">
          <div className="admin-orders-card-heading">
            <ShoppingBag size={22} />
            <h2>All Orders ({orders.length})</h2>
          </div>

          {loading ? (
            <p className="admin-orders-message">
              Loading orders...
            </p>
          ) : orders.length === 0 ? (
            <p className="admin-orders-message">
              No orders found.
            </p>
          ) : (
            <div className="admin-orders-table-wrapper">
              <table className="admin-orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Update Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>#{order._id.slice(-8)}</td>

                      <td>
                        {order.shippingAddress?.fullName || "N/A"}
                      </td>

                      <td>
                        ₹{Number(order.totalPrice || 0).toLocaleString("en-IN")}
                      </td>

                      <td>
                        {order.paymentMethod} / {order.paymentStatus}
                      </td>

                      <td>
                        <span className="admin-order-status">
                          {order.orderStatus}
                        </span>
                      </td>

                      <td>
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            handleStatusUpdate(order._id, e.target.value)
                          }
                          className="admin-status-select"
                          disabled={order.orderStatus === "CANCELLED"}
                        >
                          <option value="PLACED">Placed</option>
                          <option value="CONFIRMED">Confirmed</option>
                          <option value="SHIPPED">Shipped</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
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

export default AdminOrders;
