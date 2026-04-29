import React, { useEffect, useState } from "react";
import "./CustomerDelivered.css";
import { useNavigate } from "react-router-dom";

function CustomerDelivered() {
  const navigate = useNavigate();
  const [delivery, setDelivery] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("lastDelivered"));
    console.log("Delivery Data:", data); // 🔥 DEBUG
    setDelivery(data);
  }, []);

  return (
    <div className="success-wrapper">
      <div className="success-card">

        <div className="icon">✔</div>

        <h2>Order Delivered Successfully 🎉</h2>

        <p>Your parcel has been delivered safely.</p>

        <div className="info-box">

          {delivery ? (
            <>
              <p><b>ID:</b> TRK{delivery._id}</p>
              <p><b>Status:</b> {delivery.status} ✅</p>
              <p><b>From:</b> {delivery.pickup}</p>
              <p><b>To:</b> {delivery.destination}</p>
            </>
          ) : (
            <p>No delivery data found ❌</p>
          )}

        </div>

        <button onClick={() => navigate("/sender")}>
          Go to Dashboard
        </button>

      </div>
    </div>
  );
}

export default CustomerDelivered;