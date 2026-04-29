import { useState } from "react";
import "./LoginPage.css";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("LOGIN CLICKED");
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("FULL DATA:", data);

        // 🔥 FIXED STORAGE (IMPORTANT)
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", data.user.username);
        localStorage.setItem("userRole", data.user.role);
        localStorage.setItem("userId", data.user.id); // ✅ MAIN FIX

        // 🔥 NAVIGATION
        if (data.user.role === "customer") {
          navigate("/home");
        } else {
          navigate("/courier-dashboard");
        }

      } else {
        setError(data.message || "Invalid credentials");
      }

    } catch (err) {
      setError("Server not reachable");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-form-container">

        <div className="logo-header">
          DE<span>LIVO</span>
        </div>

        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">
          Sign in with your username and password.
        </p>

        <form onSubmit={handleLogin} className="login-form">

          <div className="role-selector">
            <label>I am a:</label>
            <div className="radio-group">
              <input
                type="radio"
                id="customer"
                name="role"
                value="customer"
                checked={role === "customer"}
                onChange={(e) => setRole(e.target.value)}
              />
              <label htmlFor="customer">Customer</label>

              <input
                type="radio"
                id="driver"
                name="role"
                value="driver"
                checked={role === "driver"}
                onChange={(e) => setRole(e.target.value)}
              />
              <label htmlFor="driver">Delivery Personnel</label>
            </div>
          </div>

          <div className="input-group">
            <label>Username:</label>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="options-row">
            <div className="remember-me">
              <input type="checkbox" id="check" defaultChecked />
              <label htmlFor="check">Remember Me</label>
            </div>

            <button
              type="button"
              className="forgot-btn"
              onClick={() => navigate("/forgot")}
            >
              Forgot Password?
            </button>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="signin-btn">
            Sign in
          </button>

          <div className="signup-text">
            Don't have an account?
            <Link to="/register"> Sign Up</Link>
          </div>
        </form>
      </div>

      <div className="image-column">
        <div className="background-image-container"></div>
      </div>
    </div>
  );
}

export default LoginPage;