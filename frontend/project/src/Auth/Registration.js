import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Registration() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validation
    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }

    if (user.password.length < 4) {
      setError("Password must be at least 4 characters ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/register", user);

      if (res.data.success) {
        alert("Registration Successful 🎉");
        navigate("/");
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      console.log(err);
      setError("Server error ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="glass-box">
        <h2>Create Account 💖</h2>
        <p className="subtitle">Join us today</p>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <span>👤</span>
            <input name="name" placeholder="Full Name" onChange={handleChange} required />
          </div>

          <div className="input-group">
            <span>📧</span>
            <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
          </div>

          <div className="input-group">
            <span>🔒</span>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span>🔒</span>
            <input
              type={showPass ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
          </div>

          {/* Show/Hide */}
          <p onClick={() => setShowPass(!showPass)} style={{ cursor: "pointer" }}>
            {showPass ? "Hide Password 👁" : "Show Password 👁"}
          </p>

          {/* Error */}
          {error && <p style={{ color: "yellow" }}>{error}</p>}

          <button type="submit">Register</button>
        </form>

        <p className="link-text">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Registration;