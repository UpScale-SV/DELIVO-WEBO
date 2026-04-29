import React, { useState } from "react";
import "./Shipment.css";
import { useNavigate } from "react-router-dom";

function Shipment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pickup: "",
    destination: "",
    type: "Standard Parcel",
    weight: ""
  });

  const [cost, setCost] = useState(25);

  const handleChange = (e) => {
    const updated = { ...formData, [e.target.name]: e.target.value };
    setFormData(updated);

    if (updated.weight) {
      setCost(25 + Number(updated.weight) * 2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.pickup || !formData.destination || !formData.weight) {
      alert("Fill all fields");
      return;
    }

    try {
      // 🔥 GET USER ID FROM LOGIN
      const userId = localStorage.getItem("userId");

      const res = await fetch("http://localhost:5000/create-shipment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          userId // 🔥 IMPORTANT
        })
      });

      const data = await res.json();

      if (data.success) {
        alert("Shipment Created Successfully ✅");
        navigate("/sender");
      } else {
        alert("Something went wrong ❌");
      }

    } catch (err) {
      alert("Server error ❌");
    }
  };

  return (
    <div className="shipment-wrapper">
      <div className="shipment-container">

        <h1 className="logo">
          DE<span>LIVO</span>
        </h1>

        <p className="subtitle">
          Ready to export? Fill in the details below.
        </p>

        <form onSubmit={handleSubmit}>

          <h3>1. Delivery Route</h3>

          <label>Pickup Address</label>
          <input
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
            required
          />

          <label>Destination Address</label>
          <input
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            required
          />

          <hr />

          <h3>2. Shipment Details</h3>

          <div className="row">
            <div>
              <label>Package Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Standard Parcel</option>
                <option>Documents</option>
                <option>Cargo</option>
                <option>Express</option>
              </select>
            </div>

            <div>
              <label>Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="cost-box">
            <p>Estimated Cost:</p>
            <h2>₹{cost}.00</h2>
          </div>

          <button type="submit" className="submit-btn">
            Post Shipment
          </button>

        </form>

      </div>
    </div>
  );
}

export default Shipment;