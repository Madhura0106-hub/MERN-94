import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // ✅ Safe user fetch
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // ✅ Protect route
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Dashboard 🚀</h2>

        <div className="user-info">
          <h3>Welcome, {user?.name || "User"} 👋</h3>
          <p>Email: {user?.email || "No Email"}</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;