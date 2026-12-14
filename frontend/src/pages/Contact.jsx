
import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "react-toastify";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="section contact-page">
      <div className="container">
        <div className="contact-heading">
          <span>WE ARE HERE TO HELP</span>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">
            Have a question? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              Reach out to us for questions about products,
              orders or your shopping experience.
            </p>

            <div className="contact-info-item">
              <Mail />
              <div>
                <h3>Email</h3>
                <p>support@vibecart.com</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send Us a Message</h2>

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="primary-btn">
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
