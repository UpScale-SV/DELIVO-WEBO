import React, { useEffect, useState } from "react";
import "./ActiveDelivery.css";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import { useNavigate } from "react-router-dom";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

function ActiveDelivery() {
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("activeJob"));
    setJob(data);
  }, []);

  useEffect(() => {
    if (!job) return;

    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconUrl: markerIcon,
      shadowUrl: markerShadow,
    });

    // 🔥 Mumbai → Pune (demo)
    const pickup = [19.0760, 72.8777];
    const destination = [18.5204, 73.8567];

    const map = L.map("map");

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // auto zoom
    const bounds = L.latLngBounds([pickup, destination]);
    map.fitBounds(bounds, { padding: [50, 50] });

    // route
    L.Routing.control({
      waypoints: [
        L.latLng(...pickup),
        L.latLng(...destination)
      ],
      lineOptions: {
        styles: [{ color: "#ff6b00", weight: 6 }]
      },
      addWaypoints: false,
      draggableWaypoints: false,
      routeWhileDragging: false,
      show: false
    }).addTo(map);

    return () => map.remove();
  }, [job]);

  const handleConfirm = () => {
    alert("Pickup Confirmed 🚚");

    const all = JSON.parse(localStorage.getItem("shipments")) || [];

    const updated = all.map((s) =>
      s.trackingId === job.trackingId
        ? { ...s, status: "Picked Up" }
        : s
    );

    localStorage.setItem("shipments", JSON.stringify(updated));
    navigate("/complete");
  };

  if (!job) {
    return <h2 style={{ textAlign: "center" }}>No Active Delivery</h2>;
  }

  return (
    <>
      <div className="active-container">
        <div id="map"></div>
      </div>

      {/* 🔥 CLEAN BOTTOM PANEL */}
      <div className="delivery-details">

        <div className="status-bar">
          <span className="pulse"></span>
          Current Task: <strong>Heading to Pickup</strong>
        </div>

        <div className="info-card">

          <div className="route">
            <div>
              <p className="label">Pickup</p>
              <p className="address">{job.pickup}</p>
            </div>

            <div className="arrow">→</div>

            <div>
              <p className="label">Drop</p>
              <p className="address">{job.destination}</p>
            </div>
          </div>

          <div className="item-summary">
            <span>{job.type}</span>
            <span>ID: {job.trackingId}</span>
          </div>

        </div>

        <button className="btn-action" onClick={handleConfirm}>
          Confirm Pickup & Start Trip
        </button>

        <button className="btn-cancel">
          Report Issue
        </button>

      </div>
    </>
  );
}

export default ActiveDelivery;