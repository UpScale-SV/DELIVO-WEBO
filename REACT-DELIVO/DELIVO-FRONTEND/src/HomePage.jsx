import React, { useState } from "react";
import "./HomePage.css";
import deliveryImg from "./assets/CreateDelivery.jpg";
import { Link, useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();
  const [trackId, setTrackId] = useState("");

  const handleTrack = async () => {
    if (!trackId) return alert("Enter Tracking ID");

    try {
      const res = await fetch(`http://localhost:5000/track/${trackId}`);
      const data = await res.json();

      alert(
        `Tracking ID: ${data.trackingId}\nStatus: ${data.status}\nLocation: ${data.location}`
      );
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="page-container">
      <nav className="navbar">

        <div className="logo">
          DE<span>LIVO</span>
        </div>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <a href="#services">Services</a>
          <Link to="/track">Track</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* ✅ FIXED NAV ACTIONS */}
        <div className="nav-actions">

          <button
            className="btn-outline"
            onClick={() => navigate("/shipment")}
          >
            + New Shipment
          </button>

          <button
            className="profile-btn"
            onClick={() => navigate("/profile")}
          >
            👤 Profile
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Send anything,<br />Anywhere, Anytime.
          </h1>

          <p>
            Fast and reliable delivery for parcels, documents and cargo.
          </p>

          <div className="tracking-box">
            <input
              type="text"
              placeholder="Enter Tracking ID"
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
            />
            <button onClick={handleTrack}>Track</button>
          </div>
        </div>

        <div className="hero-image">
          <img src={deliveryImg} alt="delivery" />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services-section">
        <h2 className="section-title">Our Services</h2>

        <div className="cards-container">
          <div className="card">
            <div className="icon-box">📦</div>
            <h3>Parcel</h3>
            <p>Small to medium packages delivery.</p>
          </div>

          <div className="card">
            <div className="icon-box">📄</div>
            <h3>Documents</h3>
            <p>Safe delivery of important papers.</p>
          </div>

          <div className="card">
            <div className="icon-box">🛋️</div>
            <h3>Cargo</h3>
            <p>Heavy items and bulk transport.</p>
          </div>

          <div className="card">
            <div className="icon-box">⚡</div>
            <h3>Express</h3>
            <p>Fast same-day delivery service.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;