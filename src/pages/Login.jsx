import React, { useState, useEffect } from "react"; // ✅ added useEffect
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ NEW: auto redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("auth")) {
      navigate("/dashboard");
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    // ✅ NEW: check if user exists first
    if (!savedUser) {
      alert("No account found. Please signup first.");
      return;
    }

    if (
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem("auth", "true");
      navigate("/dashboard"); // ✅ correct route
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          value={email} // ✅ controlled input
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password} // ✅ controlled input
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button}>Login</button>

        <p style={styles.text}>
          No account? <Link to="/">Signup</Link>
        </p>
      </form>
    </div>
  );
}

/* SAME STYLES (NO CHANGE) */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#050b1a"
  },
  card: {
    background: "#0f172a",
    padding: "30px",
    borderRadius: "10px",
    width: "300px"
  },
  title: { color: "#a855f7", textAlign: "center" },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#020617",
    color: "white",
    border: "1px solid #1e293b"
  },
  button: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    background: "#a855f7",
    border: "none",
    color: "white"
  },
  text: { marginTop: "10px", color: "#94a3b8" }
};