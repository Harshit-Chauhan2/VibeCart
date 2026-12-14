
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import "./MyOrders.css";

const MyOrders = () => {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/orders/myorders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.success) {
          setOrders(response.data.orders);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load orders."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <h2>Loading your orders...</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">My Orders</h1>
        <p className="section-subtitle">
          Track and manage your VibeCart purchases.
        </p>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <h2>No orders yet!</h2>
            <p>Your placed orders will appear here.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-header">
                  <div>
                    <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                    <p>
                      {new Date(order.createdAt).toLocaleDateString(
                        "en-IN"
                      )}
                    </p>
                  </div>

                  <span className={`order-status ${order.orderStatus.toLowerCase()}`}>
                    {order.orderStatus}
                  </span>
                </div>

                <div className="order-products">
                  {order.orderItems.map((item, index) => (
                    <div className="order-product" key={index}>
                      {item.image && (
                        <img src={item.image} alt={item.name} />
                      )}

                      <div>
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p>Price: ₹{item.price.toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div>
                    <p>Payment: {order.paymentMethod}</p>
                    <p>Payment Status: {order.paymentStatus}</p>
                  </div>

                  <strong>
                    Total: ₹{order.totalPrice.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyOrders;
