import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Dummy check - replace with API call as needed
    // For now, just simulate a login process
    const dummyUser = {
      email: "user@example.com",
      password: "password123",
    };

    if (email === dummyUser.email && password === dummyUser.password) {
      // Redirect on successful login
      window.location.href = "/view"; // or your admin/user dashboard route
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-title">GardenGuard</div>
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="/regi">Register</a></li>
          <li><a href="#about-us">About Us</a></li>
        </ul>
      </nav>

      <div className="login-form">
        {error && <p className="error-message">{error}</p>}

        <h2>Login to GardenGuard</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input type="submit" value="Login" />
          </div>
        </form>

        <div className="info-text">
          <p>
            Don't have an account? <a href="/regi">Register here</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
