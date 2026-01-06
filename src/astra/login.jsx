import React, { useState } from "react";
import axios from "axios";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function LoginModal({ onClose, onSwitch, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        { email, password }
      );

      // 🔹 Save token
      localStorage.setItem("token", res.data.token);

      // 🔹 Notify navbar
      onLoginSuccess();
    } catch (err) {
      alert("Invalid login");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="modal-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="modal-switch">
          Don't have an account?
          <span onClick={onSwitch}> Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
