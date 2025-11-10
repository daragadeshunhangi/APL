import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import "./UserLogin.css";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // ✅ initialize navigate

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now, just show alert
    alert(`User Login\nEmail: ${email}\nPassword: ${password}`);

    // ✅ redirect to ViewPlant page
    navigate("/View-Plant");
  };

  return (
    <div className="login-container">
      <h2>User Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      {/* 👇 Registration link */}
      <p className="register-text">
        Don’t have an account?{" "}
        <Link to="/User-Register">Register here</Link>
      </p>
    </div>
  );
};

export default UserLogin;
