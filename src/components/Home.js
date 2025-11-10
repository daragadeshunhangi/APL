import React from "react";
import { useNavigate } from "react-router-dom";
import "../Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="logo">GARDENGUARD</div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <button className="link-button" onClick={() => navigate("/admin-login")}>Admin</button>
          <button className="link-button" onClick={() => navigate("/user-login")}>Login</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to GardenGuard</h1>
        <p>Your reliable nursery management system</p>
      </section>

      {/* Images Section */}
      <section className="images-section">
        <div className="image-card">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.1dy4xfZOUVW0PpuraF_2AQHaE8?pid=Api&P=0&h=180"
            alt="Seedlings"
          />
        </div>
        <div className="image-card">
          <img
            src="https://i.pinimg.com/originals/df/be/d6/dfbed69eced191bacc918c7aa6870f5f.jpg"
            alt="Greenhouse"
          />
        </div>
        <div className="image-card">
          <img
            src="https://im.whatshot.in/img/2023/Jun/istock-1363636142-1686641285.jpg"
            alt="Nursery"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About GardenGuard</h2>
        <p>
          GardenGuard is a cutting-edge nursery management system designed to help manage
          plant growth, track plant health, and organize your garden nursery
          efficiently. Whether you are a small plant enthusiast or a large nursery owner,
          GardenGuard helps you stay organized and on top of your plant care needs.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2025 <span className="brand">GardenGuard</span>. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
