import "./Checkout.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { token } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <h2 className="section-title">Your cart is empty</h2>
          <button className="primary-btn" onClick={() => navigate("/shop")}>
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      toast.error("Enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(formData.postalCode)) {
      toast.error("Enter a valid 6-digit postal code.");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress: formData,
        paymentMethod: "COD",
      };

      const response = await axios.post(
        "http://localhost:5000/api/orders",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        clearCart();
        toast.success("Order placed successfully!");
        navigate("/my-orders");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        <p className="section-subtitle">
          Complete your delivery details to place your order.
        </p>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Shipping Information</h2>

            <label>Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />

            <label>Phone Number</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={10}
              inputMode="numeric"
              placeholder="10-digit phone number"
            />

            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="House number, street, area"
              rows="3"
            />

            <div className="checkout-row">
              <div>
                <label>City</label>
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="City"
                />
              </div>

              <div>
                <label>State</label>
                <input
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="State"
                />
              </div>
            </div>

            <label>Postal Code</label>
            <input
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              required
              maxLength={6}
              inputMode="numeric"
              placeholder="6-digit postal code"
            />

            <h2 className="payment-heading">Payment Method</h2>
            <div className="payment-option">
              <input type="radio" checked readOnly />
              <span>Cash on Delivery (COD)</span>
            </div>

            <button
              className="primary-btn checkout-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div className="checkout-item" key={item._id}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="checkout-total">
              <span>Shipping</span>
              <strong>FREE</strong>
            </div>

            <div className="checkout-grand-total">
              <span>Total</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
