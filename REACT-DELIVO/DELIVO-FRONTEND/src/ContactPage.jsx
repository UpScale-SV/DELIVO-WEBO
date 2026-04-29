import React, { useState } from "react";
import "./ContactPage.css";
import { useNavigate } from "react-router-dom";

function ContactPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message sent successfully ✅");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-container">

        <div className="contact-header">
          <h1>
            DE<span>LIVO</span>
          </h1>
        </div>

        <div className="contact-box">
          <h2>Contact Us</h2>
          <p>We’d love to hear from you. Fill the form below.</p>

          <form onSubmit={handleSubmit} className="contact-form">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Send Message</button>
          </form>

          <button
            className="back-btn"
            onClick={() => navigate("/home")}
          >
            Back to Home
          </button>

        </div>
      </div>
    </div>
  );
}

export default ContactPage;