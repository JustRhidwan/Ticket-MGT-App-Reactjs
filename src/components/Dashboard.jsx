// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "../utils/toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    in_progress: 0,
    closed: 0,
  });

  // ✅ Check auth on mount
  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      toast("Your session has expired — please log in again.", "error");
      navigate("/auth/login");
    } else {
      const savedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
      setTickets(savedTickets);
    }
  }, [navigate]);

  // ✅ Compute statistics
  useEffect(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "open").length;
    const in_progress = tickets.filter((t) => t.status === "in_progress").length;
    const closed = tickets.filter((t) => t.status === "closed").length;
    setStats({ total, open, in_progress, closed });
  }, [tickets]);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    toast("Logged out successfully.", "info");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-card total">
          <h3>Total Tickets</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-card open">
          <h3>Open</h3>
          <p>{stats.open}</p>
        </div>
        <div className="stat-card in_progress">
          <h3>In Progress</h3>
          <p>{stats.in_progress}</p>
        </div>
        <div className="stat-card closed">
          <h3>Closed</h3>
          <p>{stats.closed}</p>
        </div>
      </section>

      {/* Navigation */}
      <section className="nav-links">
        <Link to="/tickets" className="btn-primary">
          Go to Ticket Management
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 TicketApp — Built for the Multi-Framework Challenge</p>
      </footer>
    </div>
  );
};

export default Dashboard;