import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [logs, setLogs] = useState(["System initialized"]);
  const [notifications, setNotifications] = useState([]);
  const [scan, setScan] = useState(10);
  const [threats, setThreats] = useState(1);
  const [risk] = useState(32);

  useEffect(() => {
    // Logs update
    const logInterval = setInterval(() => {
      const events = [
        "Suspicious process detected",
        "Unknown IP connection",
        "File accessed silently",
        "Background data transfer",
        "Microphone accessed"
      ];

      setLogs(prev => [
        events[Math.floor(Math.random() * events.length)],
        ...prev.slice(0, 5)
      ]);
    }, 3000);

    // Notifications
    const notifyInterval = setInterval(() => {
      const alerts = [
        "⚠ Suspicious activity blocked",
        "🔴 Data leak attempt detected",
        "🟠 Mic accessed",
        "🟢 System secure"
      ];

      setNotifications(prev => [
        alerts[Math.floor(Math.random() * alerts.length)],
        ...prev.slice(0, 3)
      ]);
    }, 4000);

    // Scan progress
    const scanInterval = setInterval(() => {
      setScan(prev => (prev < 100 ? prev + 5 : 100));
    }, 1000);

    // Threat counter
    const threatInterval = setInterval(() => {
      setThreats(prev => prev + 1);
    }, 5000);

    return () => {
      clearInterval(logInterval);
      clearInterval(notifyInterval);
      clearInterval(scanInterval);
      clearInterval(threatInterval);
    };
  }, []);

  const getColor = (level) => {
    if (level === "High") return "#ef4444";
    if (level === "Medium") return "#f59e0b";
    return "#22c55e";
  };

  const processes = [
    { name: "chrome.exe", status: "Safe" },
    { name: "unknown.exe", status: "Suspicious" },
    { name: "system32.exe", status: "Safe" }
  ];

  return (
    <div style={styles.app}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>DARK GUARD</h2>

        <div style={styles.nav}>
          <Link to="/" style={styles.active}>Dashboard</Link>
          <Link to="/scan" style={styles.link}>Scan</Link>
          <Link to="/firewall" style={styles.link}>Firewall</Link>
          <Link to="/quarantine" style={styles.link}>Quarantine</Link>
          <Link to="/settings" style={styles.link}>Settings</Link>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.content}>
        <h1>Spyware Intelligence Dashboard</h1>
        <p style={styles.sub}>
          Real-time monitoring of hidden threats and system behavior
        </p>

        {/* 🔔 Notifications */}
        <div style={styles.notifyBox}>
          {notifications.map((n, i) => (
            <div key={i} style={styles.notify}>{n}</div>
          ))}
        </div>

        {/* GRID */}
        <div style={styles.grid}>

          <div style={styles.card}>
            <h3>AI Risk Score</h3>
            <h2 style={{ color: "#a855f7" }}>{risk}/100</h2>
            <p>Low Risk</p>
          </div>

          <div style={styles.card}>
            <h3>Threats Detected</h3>
            <h2 style={{ color: "#ef4444" }}>{threats}</h2>
          </div>

          <div style={styles.card}>
            <h3>System Health</h3>
            <p>CPU: 28%</p>
            <p>Memory: 46%</p>
            <p>Disk: 72%</p>
          </div>

          <div style={styles.card}>
            <h3>Live Scan</h3>
            <div style={styles.bar}>
              <div style={{ ...styles.fill, width: scan + "%" }} />
            </div>
            <p>{scan}% completed</p>
          </div>

          <div style={styles.card}>
            <h3>Network Activity</h3>
            <p>Connections: 12</p>
            <p style={{ color: "red" }}>Unknown IP detected</p>
          </div>

          <div style={styles.card}>
            <h3>Processes</h3>
            {processes.map((p, i) => (
              <p key={i} style={{ color: p.status === "Safe" ? "#22c55e" : "#f59e0b" }}>
                {p.name} - {p.status}
              </p>
            ))}
          </div>

          <div style={styles.card}>
            <h3>Live Activity</h3>
            {logs.map((log, i) => (
              <p key={i}>⚠ {log}</p>
            ))}
          </div>

          <div style={styles.card}>
            <h3>File Activity</h3>
            <p>report.docx → Accessed</p>
            <p style={{ color: "orange" }}>data.exe → Modified</p>
          </div>

          <div style={styles.card}>
            <h3>Threat Level</h3>
            <p style={{ color: getColor("High") }}>High Threat Detected</p>
          </div>

        </div>

        {/* AI RECOMMENDATION */}
        <div style={styles.card}>
          <h3>AI Recommendation</h3>
          <p style={{ color: "#a855f7" }}>
            Unusual microphone activity detected. Run full system scan.
          </p>
        </div>

        {/* ACTIONS */}
        <div style={styles.card}>
          <h3>Quick Actions</h3>
          <button style={styles.btn} onClick={() => alert("Process Killed")}>
            Kill Process
          </button>
          <button style={styles.btn} onClick={() => alert("IP Blocked")}>
            Block IP
          </button>
          <button style={styles.btn} onClick={() => alert("File Isolated")}>
            Isolate File
          </button>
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

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "20px"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    boxShadow: "0 0 10px rgba(168,85,247,0.1)"
  },

  btn: {
    marginRight: "10px",
    marginTop: "10px",
    padding: "10px",
    background: "#a855f7",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  notifyBox: {
    marginBottom: "15px"
  },

  notify: {
    background: "#1e1b4b",
    padding: "10px",
    marginBottom: "5px",
    borderRadius: "6px",
    border: "1px solid #a855f7"
  },

  bar: {
    height: "8px",
    background: "#1e293b",
    borderRadius: "5px",
    marginTop: "10px"
  },

  fill: {
    height: "100%",
    background: "#a855f7",
    borderRadius: "5px"
  }
};