import React, { useEffect, useState } from "react";
import "./SenderDashboard.css";
import { useNavigate } from "react-router-dom";

function SenderDashboard() {
  const [shipments, setShipments] = useState([]);
  const navigate = useNavigate();

  // 🔥 FETCH FROM DATABASE
  useEffect(() => {
    const userId = localStorage.getItem("userId");

    fetch(`http://localhost:5000/my-orders/${userId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Shipments:", data); // DEBUG
        setShipments(data);
      })
      .catch(() => setShipments([]));
  }, []);

  // ❌ REMOVE localStorage logic (NOT NEEDED)
  const clearAll = () => {
    alert("Reset disabled (DB in use)");
  };

  return (
    <div className="page">
      <div className="dashboard">

        {/* HEADER */}
        <div className="header">
          <h2 className="logo">DE<span>LIVO</span></h2>

          <div>
            <button
              className="new-btn"
              onClick={() => navigate("/shipment")}
            >
              + New Shipment
            </button>

            <button className="reset-btn" onClick={clearAll}>
              Reset
            </button>
          </div>
        </div>

        <h1 className="title">My Dashboard</h1>
        <p className="subtitle">
          Track and manage your outgoing parcels.
        </p>

        {/* 🔥 STATS (WORKING) */}
        <div className="stats">
          <div className="box">
            <h2>{shipments.length}</h2>
            <p>Total Sent</p>
          </div>

          <div className="box">
            <h2>
              {shipments.filter(s => s.status === "In Transit").length}
            </h2>
            <p>In Transit</p>
          </div>

          <div className="box">
            <h2>
              {shipments.filter(s => s.status === "Delivered").length}
            </h2>
            <p>Delivered</p>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-container">
          <h3>Recent Shipments</h3>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Pickup</th>
                  <th>Destination</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {shipments.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No shipments found
                    </td>
                  </tr>
                ) : (
                  shipments.map((item) => (
                    <tr key={item._id}>
                      {/* 🔥 FIXED TRACKING ID */}
                      <td>TRK{item._id}</td>

                      <td>{item.pickup}</td>
                      <td>{item.destination}</td>

                      <td className="status">
                        {item.status === "Delivered"
                          ? "Delivered ✅"
                          : "In Transit 🚚"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SenderDashboard;