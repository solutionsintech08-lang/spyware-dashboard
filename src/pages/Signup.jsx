import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ NEW: if already logged in → go to dashboard
  useEffect(() => {
    if (localStorage.getItem("auth")) {
      navigate("/dashboard");
    }
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    // ✅ NEW: prevent duplicate signup
    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser && existingUser.email === email) {
      alert("User already exists. Please login.");
      navigate("/login");
      return;
    }

    // ✅ SAVE USER
    localStorage.setItem("user", JSON.stringify({ email, password }));

    alert("Signup successful!");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSignup}>
        <h2 style={styles.title}>Signup</h2>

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

        <button style={styles.button}>Signup</button>

        <p style={styles.text}>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

/* SAME STYLES */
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