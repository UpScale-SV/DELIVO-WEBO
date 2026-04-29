import React from "react";
import { Link } from "react-router-dom";
import "./ProfilePage.css";

const ProfilePage = () => {
  const hasOrders = true; // change dynamically later

  return (
    <div className="profile-container">
      {/* Header */}
      <div className="profile-header">
        <div className="profile-left">
          <div className="avatar"></div>
          <div>
            <h2>admin's Profile</h2>
            <p>Welcome back, admin!</p>
            <span className="badge">Customer</span>
          </div>
        </div>

        {/* FIXED BUTTON */}
        <button className="edit-btn">Edit Profile</button>
      </div>

      {/* Account Info */}
      <div className="section">
        <h3>📍 Account Information</h3>
        <p><b>Email:</b> guest@delivo.com</p>
        <p><b>Address:</b> 123 Delivo Lane, Parcel City</p>
        <p><b>Member Since:</b> January 15, 2024</p>
      </div>

      {/* Order Summary */}
      <div className="section">
        <h3>🚚 Order Summary</h3>

        <div className="status">
          <h4>📦 Delivery Status</h4>
          <p>No orders yet</p>
        </div>

        <div className="cards">
          <div className="card">
            <h2>15</h2>
            <p>Total Orders</p>
          </div>

          <div className="card">
            <h2>3</h2>
            <p>Active Shipments</p>
          </div>

          <div className="card">
            <h2>150</h2>
            <p>Delivo Points</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="section">
        <h3>⚡ Quick Actions</h3>

        <div className="actions">
          <button className="primary">Dashboard</button>

          {/* FIXED TEXT */}
          <Link to="/profile/history" className="outline">View Order History</Link>

          {/* FIXED ENABLE/DISABLE */}
          <button className={hasOrders ? "primary" : "disabled"}>
            Track Shipment
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <span>About Delivo</span>
        <span>Support Center</span>
        <span className="logout">Logout</span>
      </div>
    </div>
  );
};

export default ProfilePage;