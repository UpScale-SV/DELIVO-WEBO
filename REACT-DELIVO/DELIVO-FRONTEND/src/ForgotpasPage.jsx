import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotpasPage.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://127.0.0.1:5000/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Reset link sent to your email");
      } else {
        setMessage(data.message || "Error occurred");
      }
    } catch (err) {
      setMessage("Server not reachable");
    }
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-form-container">

        <div className="logo-header">
          De<span>livo</span>
        </div>

        <h2 className="forgot-title">Forgot Password?</h2>
        <p className="forgot-subtitle">
          Enter your email to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="forgot-form">
          <div className="input-group">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {message && (
            <p className="message-text">{message}</p>
          )}

          <button type="submit" className="reset-btn">
            Send Reset Link
          </button>
        </form>

        <p className="back-text" onClick={() => navigate("/")}>
          ← Back to Login
        </p>

      </div>

      <div className="image-column">
        <div className="background-image-container"></div>
      </div>
    </div>
  );
};

export default ForgotPassword;