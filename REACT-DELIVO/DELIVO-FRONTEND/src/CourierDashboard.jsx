import React, { useEffect, useState } from "react";
import "./CourierDashboard.css";
import { useNavigate } from "react-router-dom";

function CourierDashboard() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => {
        // 🔥 Only show NOT delivered jobs
        const filtered = data.filter(job => job.status !== "Delivered");
        setJobs(filtered);
      })
      .catch(() => setJobs([]));
  }, []);

  // 🔥 ACCEPT FUNCTION
  const handleAccept = (job) => {
    console.log("Accepted:", job);

    // ✅ Save selected job (with _id)
    localStorage.setItem("activeJob", JSON.stringify(job));

    // ✅ Navigate to CompleteDelivery page
    navigate("/complete");
  };

  return (
    <div className="page">
      <div className="dashboard">

        <div className="header">
          <h2 className="logo">
            DE<span>LIVO</span>
          </h2>
        </div>

        <h1 className="title">Available Deliveries</h1>

        {jobs.length === 0 ? (
          <p className="empty">No deliveries available</p>
        ) : (
          <div className="list">

            {jobs.map((job) => (
              <div key={job._id} className="row">

                <div className="left">
                  <span className="badge">{job.type}</span>

                  <div className="details">
                    <p className="route">
                      <b>{job.pickup}</b>
                      <span className="arrow"> → </span>
                      <b>{job.destination}</b>
                    </p>

                    <p className="light">
                      Weight: {job.weight} kg
                    </p>

                    {/* 🔥 STATUS SHOW */}
                    <p>
                      Status: <b>{job.status}</b>
                    </p>
                  </div>
                </div>

                <div className="right">
                  <h3 className="price">₹{job.weight * 20}</h3>

                  <button
                    className="btn"
                    onClick={() => handleAccept(job)}
                  >
                    Start Delivery 🚚
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default CourierDashboard;