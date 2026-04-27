import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Settings() {
  const [realTime, setRealTime] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [micProtection, setMicProtection] = useState(true);
  const [cameraProtection, setCameraProtection] = useState(true);
  const [sensitivity, setSensitivity] = useState("Medium");

  const toggleBtn = (value, setter) => setter(!value);

  return (
    <div style={styles.app}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>DARK GUARD</h2>

        <div style={styles.nav}>
          <Link to="/" style={styles.link}>Dashboard</Link>
          <Link to="/scan" style={styles.link}>Scan</Link>
          <Link to="/firewall" style={styles.link}>Firewall</Link>
          <Link to="/quarantine" style={styles.link}>Quarantine</Link>
          <Link to="/settings" style={styles.active}>Settings</Link>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.content}>
        <h1>Security Settings</h1>
        <p style={styles.sub}>
          Configure spyware detection and privacy controls
        </p>

        {/* PROTECTION */}
        <div style={styles.card}>
          <h3>Real-Time Protection</h3>
          <p>Monitor behavior and block spyware instantly</p>
          <button style={styles.toggle} onClick={() => toggleBtn(realTime, setRealTime)}>
            {realTime ? "ON" : "OFF"}
          </button>
        </div>

        <div style={styles.card}>
          <h3>Auto Updates</h3>
          <p>Keep spyware definitions updated</p>
          <button style={styles.toggle} onClick={() => toggleBtn(autoUpdate, setAutoUpdate)}>
            {autoUpdate ? "ENABLED" : "DISABLED"}
          </button>
        </div>

        <div style={styles.card}>
          <h3>Notifications</h3>
          <p>Receive alerts for suspicious activity</p>
          <button style={styles.toggle} onClick={() => toggleBtn(notifications, setNotifications)}>
            {notifications ? "ON" : "OFF"}
          </button>
        </div>

        {/* DEVICE PRIVACY */}
        <div style={styles.card}>
          <h3>Device Protection</h3>

          <p>Microphone Access Protection</p>
          <button style={styles.toggle} onClick={() => toggleBtn(micProtection, setMicProtection)}>
            {micProtection ? "ON" : "OFF"}
          </button>

          <p style={{ marginTop: "10px" }}>Camera Access Protection</p>
          <button style={styles.toggle} onClick={() => toggleBtn(cameraProtection, setCameraProtection)}>
            {cameraProtection ? "ON" : "OFF"}
          </button>
        </div>

        {/* SENSITIVITY */}
        <div style={styles.card}>
          <h3>Detection Sensitivity</h3>
          <p>Control how aggressively spyware is detected</p>

          <select
            value={sensitivity}
            onChange={(e) => setSensitivity(e.target.value)}
            style={styles.select}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* SYSTEM INFO */}
        <div style={styles.card}>
          <h3>System Info</h3>
          <p>Version: 1.0.0</p>
          <p>Last Update: 18 May 2024</p>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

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

  toggle: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#a855f7",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  select: {
    marginTop: "10px",
    padding: "8px",
    borderRadius: "6px",
    background: "#020617",
    color: "white",
    border: "1px solid #1e293b"
  }
};