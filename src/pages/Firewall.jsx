import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Firewall() {
  const [status, setStatus] = useState(true);
  const [connections, setConnections] = useState([]);
  const [blocked, setBlocked] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const ips = [
        "192.168.1.10",
        "45.23.11.90",
        "103.22.45.67",
        "Unknown IP",
        "185.67.23.90"
      ];

      const newConn = {
        ip: ips[Math.floor(Math.random() * ips.length)],
        type: Math.random() > 0.6 ? "Suspicious" : "Safe"
      };

      setConnections(prev => [newConn, ...prev.slice(0, 5)]);

      if (newConn.type === "Suspicious") {
        setBlocked(prev => prev + 1);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.app}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>DARK GUARD</h2>

        <div style={styles.nav}>
          <Link to="/" style={styles.link}>Dashboard</Link>
          <Link to="/scan" style={styles.link}>Scan</Link>
          <Link to="/firewall" style={styles.active}>Firewall</Link>
          <Link to="/quarantine" style={styles.link}>Quarantine</Link>
          <Link to="/settings" style={styles.link}>Settings</Link>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.content}>
        <h1>Spyware Firewall</h1>
        <p style={styles.sub}>
          Monitor and block suspicious network activity
        </p>

        {/* STATUS */}
        <div style={styles.card}>
          <h3>Firewall Status</h3>

          <p>
            Status:{" "}
            <span style={{ color: status ? "#a855f7" : "#ef4444" }}>
              {status ? "Active" : "Disabled"}
            </span>
          </p>

          <button
            style={styles.btn}
            onClick={() => setStatus(!status)}
          >
            {status ? "Disable Firewall" : "Enable Firewall"}
          </button>
        </div>

        {/* BLOCKED COUNT */}
        <div style={styles.card}>
          <h3>Blocked Threats</h3>
          <h2 style={{ color: "#ef4444" }}>{blocked}</h2>
        </div>

        {/* LIVE CONNECTIONS */}
        <div style={styles.card}>
          <h3>Live Network Activity</h3>

          {connections.map((conn, i) => (
            <div key={i} style={styles.row}>
              <span>{conn.ip}</span>
              <span
                style={{
                  color: conn.type === "Safe" ? "#22c55e" : "#f59e0b"
                }}
              >
                {conn.type}
              </span>
            </div>
          ))}
        </div>

        {/* RULES */}
        <div style={styles.card}>
          <h3>Firewall Rules</h3>

          <div style={styles.row}>
            <span>Allow HTTPS (443)</span>
            <span style={styles.on}>Allowed</span>
          </div>

          <div style={styles.row}>
            <span>Block Unknown Apps</span>
            <span style={{ color: "#ef4444" }}>Blocked</span>
          </div>
        </div>

        {/* ALERT */}
        <div style={styles.card}>
          <h3>Security Alert</h3>
          <p style={{ color: "#a855f7" }}>
            Suspicious outgoing traffic detected. Recommend blocking IP.
          </p>
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES (same as yours) ================= */

const styles = {
  app: {
    display: "flex",
    background: "#050b1a",
    color: "white",
    minHeight: "100vh",
    fontFamily: "sans-serif"
  },

  sidebar: {
    width: "230px",
    background: "#020617",
    padding: "20px",
    borderRight: "1px solid #1e293b"
  },

  logo: {
    color: "#a855f7",
    marginBottom: "30px"
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  link: {
    color: "#94a3b8",
    textDecoration: "none",
    padding: "8px"
  },

  active: {
    background: "#581c87",
    padding: "8px",
    borderRadius: "6px",
    color: "white",
    textDecoration: "none"
  },

  content: {
    flex: 1,
    padding: "20px"
  },

  sub: {
    color: "#94a3b8",
    marginBottom: "20px"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    marginBottom: "20px",
    boxShadow: "0 0 10px rgba(168,85,247,0.1)"
  },

  btn: {
    marginTop: "10px",
    padding: "10px",
    background: "#a855f7",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  },

  on: {
    color: "#a855f7"
  }
};