import React, { useState } from "react";
import "./CompleteDelivery.css";
import { useNavigate } from "react-router-dom";

function CompleteDelivery() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  const handleComplete = async () => {
    setLoading(true);

    const activeJob = JSON.parse(localStorage.getItem("activeJob"));

    if (!activeJob) {
      alert("No active job found ❌");
      return;
    }

    try {
      const shipmentId = activeJob._id;

      // 🔥 UPDATE STATUS IN MONGODB
      const res = await fetch(`http://localhost:5000/update-status/${shipmentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: "Delivered" })
      });

      const data = await res.json();

      if (data.success) {

  // ✅ SAVE UPDATED DATA (DB se aaya hua)
  localStorage.setItem("lastDelivered", JSON.stringify(data.data));

  alert("Delivery Completed ✅");
navigate("/home");
} else {
        alert("Failed to update ❌");
      }

    } catch (err) {
      alert("Server error ❌");
    }
  };

  return (
    <div className="completion-wrapper">

      <div className="completion-card">

        <div className="success-icon">✔</div>

        <h2>Arrived at Destination!</h2>
        <p className="subtitle">
          Please complete the steps below to finish the delivery.
        </p>

        {/* PHOTO */}
        <label className="section-title">Take Photo of Parcel</label>
        <div className="upload-box">
          <span>Upload Photo</span>
          <input type="file" accept="image/*" />
        </div>

        {/* NOTE */}
        <label className="section-title">Delivery Note</label>
        <textarea
          className="note-box"
          placeholder="Add note (optional)..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {/* EARNINGS */}
        <div className="earnings-box">
          <p>Trip Earnings</p>
          <h1>₹1500</h1>
        </div>

        {/* BUTTON */}
        <button
          className="complete-btn"
          onClick={handleComplete}
          disabled={loading}
        >
          {loading ? "Processing..." : "Complete & Collect Payment"}
        </button>

      </div>

    </div>
  );
}

export default CompleteDelivery;