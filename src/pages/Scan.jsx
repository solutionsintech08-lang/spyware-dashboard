import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Scan() {
  const [progress, setProgress] = useState(10);
  const [files, setFiles] = useState(0);
  const [threats, setThreats] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 5 : 100));
      setFiles(prev => prev + Math.floor(Math.random() * 50));

      const events = [
        "Scanning hidden process...",
        "Checking microphone access...",
        "Analyzing background app...",
        "Monitoring network packets...",
        "Detecting keylogger behavior..."
      ];

      setLogs(prev => [
        events[Math.floor(Math.random() * events.length)],
        ...prev.slice(0, 5)
      ]);

      if (Math.random() > 0.7) {
        setThreats(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.app}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>DARK GUARD</h2>

        <div style={styles.nav}>
          <Link to="/" style={styles.link}>Dashboard</Link>
          <Link to="/scan" style={styles.active}>Scan</Link>
          <Link to="/firewall" style={styles.link}>Firewall</Link>
          <Link to="/quarantine" style={styles.link}>Quarantine</Link>
          <Link to="/settings" style={styles.link}>Settings</Link>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.content}>
        <h1>Spyware Scan</h1>
        <p style={styles.sub}>
          Detect hidden tracking, monitoring and data leaks
        </p>

        {/* SCAN OPTIONS */}
        <div style={styles.scanGrid}>
          <div style={styles.cardActive}>
            <h3>Behavior Scan</h3>
            <p>Detect suspicious behavior</p>
          </div>

          <div style={styles.card}>
            <h3>Process Scan</h3>
            <p>Scan hidden processes</p>
          </div>

          <div style={styles.card}>
            <h3>Network Scan</h3>
            <p>Detect data leaks</p>
          </div>

          <div style={styles.card}>
            <h3>Device Scan</h3>
            <p>Camera / Mic access</p>
          </div>
        </div>

        {/* ACTIVE SCAN */}
        <div style={styles.scanBox}>
          <div style={styles.progressCircle}>
            {progress}%
          </div>

          <div>
            <h3>Scanning System...</h3>

            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: progress + "%" }} />
            </div>

            <div style={styles.stats}>
              <span>Files: {files}</span>
              <span style={{ color: "red" }}>Threats: {threats}</span>
              <span>Live Scan</span>
            </div>
          </div>
        </div>

        {/* LIVE LOGS */}
        <div style={styles.table}>
          <h3>Live Detection Logs</h3>

          {logs.map((log, i) => (
            <div key={i} style={styles.row}>
              <span>⚠ {log}</span>
            </div>
          ))}
        </div>

        {/* DETECTIONS */}
        <div style={styles.table}>
          <h3>Detected Threats</h3>

          {threats === 0 && <p>No spyware detected</p>}

          {threats > 0 && (
            <>
              <div style={styles.row}>
                <span>Keylogger.Activity</span>
                <span style={{ color: "red" }}>High</span>
                <span>Blocked</span>
              </div>

              <div style={styles.row}>
                <span>Mic.Access.Hidden</span>
                <span style={{ color: "orange" }}>Medium</span>
                <span>Detected</span>
              </div>
            </>
          )}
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
  scanGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px"
  },
  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #1e293b"
  },
  cardActive: {
    background: "#1e1b4b",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #a855f7"
  },
  scanBox: {
    display: "flex",
    gap: "20px",
    marginTop: "25px",
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px"
  },
  progressCircle: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    border: "6px solid #a855f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  progressBar: {
    height: "8px",
    background: "#1e293b",
    borderRadius: "5px",
    marginTop: "10px"
  },
  progressFill: {
    height: "100%",
    background: "#a855f7",
    borderRadius: "5px"
  },
  stats: {
    display: "flex",
    gap: "20px",
    marginTop: "10px"
  },
  table: {
    marginTop: "25px",
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  }
};