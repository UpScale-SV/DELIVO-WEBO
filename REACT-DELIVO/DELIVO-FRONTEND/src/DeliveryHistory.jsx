import React from "react";
import { Link } from "react-router-dom";
import "./DeliveryHistory.css";

const deliveryHistory = [
  {
    id: "TRK1109",
    pickup: "12 Market St",
    destination: "55 Harbor Ave",
    type: "Standard",
    weight: "4.2 kg",
    status: "Delivered",
    date: "2026-04-18",
  },
  {
    id: "TRK1110",
    pickup: "88 Pine Road",
    destination: "203 Oak Blvd",
    type: "Express",
    weight: "2.5 kg",
    status: "Delivered",
    date: "2026-04-23",
  },
  {
    id: "TRK1111",
    pickup: "400 Elm St",
    destination: "18 Sunset Dr",
    type: "Priority",
    weight: "7.8 kg",
    status: "In Transit",
    date: "2026-04-27",
  },
];

const DeliveryHistory = () => {
  const totalDeliveries = deliveryHistory.length;
  const deliveredCount = deliveryHistory.filter((item) => item.status === "Delivered").length;
  const activeCount = deliveryHistory.filter((item) => item.status !== "Delivered").length;

  return (
    <div className="history-container">
      <div className="history-header">
        <div>
          <h1>Delivery History</h1>
          <p>Review completed shipments and track recent delivery updates.</p>
        </div>
        <Link to="/profile" className="history-back-link">
          Back to Profile
        </Link>
      </div>

      <div className="history-summary">
        <div className="history-metric">
          <span>Total deliveries</span>
          <strong>{totalDeliveries}</strong>
        </div>
        <div className="history-metric">
          <span>Delivered</span>
          <strong>{deliveredCount}</strong>
        </div>
        <div className="history-metric">
          <span>Active / In Transit</span>
          <strong>{activeCount}</strong>
        </div>
      </div>

      <div className="history-list">
        {deliveryHistory.map((shipment) => (
          <div className="history-card" key={shipment.id}>
            <div className="history-card-top">
              <div>
                <h3>{shipment.id}</h3>
                <p>{shipment.date}</p>
              </div>
              <span className={`status-pill ${shipment.status.replace(/\s+/g, "-").toLowerCase()}`}>
                {shipment.status}
              </span>
            </div>

            <div className="history-card-row">
              <div>
                <span>Pickup</span>
                <p>{shipment.pickup}</p>
              </div>
              <div>
                <span>Destination</span>
                <p>{shipment.destination}</p>
              </div>
            </div>

            <div className="history-card-row small">
              <div>
                <span>Type</span>
                <p>{shipment.type}</p>
              </div>
              <div>
                <span>Weight</span>
                <p>{shipment.weight}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryHistory;
