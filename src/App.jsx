import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Scan from "./pages/Scan";
import Firewall from "./pages/Firewall";
import Quarantine from "./pages/Quarantine";
import Settings from "./pages/Settings";

/* 🔒 PROTECTED ROUTE */
function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem("auth");
  return isAuth ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>

        {/* ✅ SIGNUP (BOTH PATHS) */}
        <Route path="/" element={<Signup />} />
        <Route path="/signup" element={<Signup />} /> {/* 🔥 ADD THIS */}

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/scan"
          element={<ProtectedRoute><Scan /></ProtectedRoute>}
        />

        <Route
          path="/firewall"
          element={<ProtectedRoute><Firewall /></ProtectedRoute>}
        />

        <Route
          path="/quarantine"
          element={<ProtectedRoute><Quarantine /></ProtectedRoute>}
        />

        <Route
          path="/settings"
          element={<ProtectedRoute><Settings /></ProtectedRoute>}
        />

      </Routes>
    </Router>
  );
}

export default App;