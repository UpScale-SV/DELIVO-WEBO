import { useState } from "react";
import "./RegisterPage.css";
import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "customer"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Registered successfully");
        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage(data.message || "Error");
      }
    } catch (error) {
      setMessage("Server not working");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-form">

        <div className="logo">DE<span>LIVO</span></div>

        <h2>Create Account</h2>
        <p className="subtitle">
          Already have an account? <Link to="/">Login</Link>
        </p>

        <form onSubmit={handleSubmit}>

          <div className="role-select">
            <label>I am a:</label>
            <div className="radio-group">
              <div className="radio-item">
                <input
                  type="radio"
                  id="customer"
                  name="role"
                  value="customer"
                  checked={formData.role === "customer"}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                />
                <label htmlFor="customer">Customer</label>
              </div>

              <div className="radio-item">
                <input
                  type="radio"
                  id="delivery"
                  name="role"
                  value="delivery"
                  checked={formData.role === "delivery"}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                />
                <label htmlFor="delivery">Delivery Personnel</label>
              </div>
            </div>
          </div>

          <label>Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {message && <p className="msg">{message}</p>}

          <button type="submit">Sign Up</button>
        </form>
      </div>

      <div className="image-box"></div>
    </div>
  );
}

export default RegisterPage;