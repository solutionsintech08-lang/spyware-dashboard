import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Quarantine() {
  const [files, setFiles] = useState([
    { name: "Keylogger.Hidden.exe", type: "Spyware", level: "High" },
    { name: "Mic.Access.dll", type: "Tracking", level: "Medium" }
  ]);

  // 🔥 Simulate new threats
  useEffect(() => {
    const interval = setInterval(() => {
      const newThreats = [
        { name: "ScreenCapture.Tool.exe", type: "Spyware", level: "High" },
        { name: "Background.Listener.dll", type: "Tracking", level: "Medium" },
        { name: "Unknown.Injector.exe", type: "Malware", level: "High" }
      ];

      setFiles(prev => [
        newThreats[Math.floor(Math.random() * newThreats.length)],
        ...prev.slice(0, 5)
      ]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const deleteFile = (index) => {
    const updated = [...files];
    updated.splice(index, 1);
    setFiles(updated);
  };

  const restoreFile = () => {
    alert("File restored safely");
  };

  const getColor = (level) => {
    return level === "High" ? "#ef4444" : "#f59e0b";
  };

  return (
    <div style={styles.app}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>DARK GUARD</h2>

        <div style={styles.nav}>
          <Link to="/" style={styles.link}>Dashboard</Link>
          <Link to="/scan" style={styles.link}>Scan</Link>
          <Link to="/firewall" style={styles.link}>Firewall</Link>
          <Link to="/quarantine" style={styles.active}>Quarantine</Link>
          <Link to="/settings" style={styles.link}>Settings</Link>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.content}>
        <h1>Quarantine</h1>
        <p style={styles.sub}>
          Isolated spyware and suspicious activities
        </p>

        {/* TABLE */}
        <div style={styles.card}>
          <h3>Detected Spyware</h3>

          {/* HEADER */}
          <div style={styles.tableHeader}>
            <span>Name</span>
            <span>Type</span>
            <span>Risk</span>
            <span style={{ textAlign: "right" }}>Actions</span>
          </div>

          {/* ROWS */}
          {files.map((file, index) => (
            <div key={index} style={styles.row}>
              <span>{file.name}</span>
              <span>{file.type}</span>

              <span style={{ color: getColor(file.level) }}>
                {file.level}
              </span>

              <div style={styles.actions}>
                <button
                  style={styles.restoreBtn}
                  onClick={() => restoreFile(index)}
                >
                  Restore
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteFile(index)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* INFO */}
        <div style={styles.card}>
          <h3>Security Info</h3>
          <p>
            Quarantined spyware is isolated to prevent tracking, data leaks, and
            unauthorized monitoring.
          </p>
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

  /* 🔥 FIXED TABLE */
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    paddingBottom: "10px",
    borderBottom: "1px solid #1e293b",
    fontWeight: "bold",
    marginTop: "10px"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #1e293b"
  },

  actions: {
    display: "flex",
    gap: "8px",
    justifyContent: "flex-end"
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  restoreBtn: {
    background: "#22c55e",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    color: "black",
    cursor: "pointer"
  }
};