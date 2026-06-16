import React from "react";
import hero from "../../../assets/notee.png";
import "./feature.css";

const Features = () => {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="overlay">

        <div className="content">
          <h1 className="feature-title">Amazing Features</h1>

          <p className="feature-text">
            Evernote provides powerful tools to help you organize your
            notes, manage tasks, and boost productivity every day.
          </p>

          <div className="feature-container">

            <div className="feature-card">
              <h3>📝 Note Creation</h3>
              <p>Create and edit notes quickly and easily.</p>
            </div>

            <div className="feature-card">
              <h3>📂 Smart Organization</h3>
              <p>Manage notes using notebooks and tags.</p>
            </div>

            <div className="feature-card">
              <h3>📎 File Attachments</h3>
              <p>Add images, documents, and files to notes.</p>
            </div>

            <div className="feature-card">
              <h3>🔍 Quick Search</h3>
              <p>Find important notes instantly.</p>
            </div>

            <div className="feature-card">
              <h3>☁️ Cloud Sync</h3>
              <p>Access notes from multiple devices.</p>
            </div>

            <div className="feature-card">
              <h3>🔒 Secure Storage</h3>
              <p>Keep your information safe and protected.</p>
            </div>

          </div>

          <div className="stats">
            <div className="stat-box">
              <h2>50K+</h2>
              <p>Notes Created</p>
            </div>

            <div className="stat-box">
              <h2>10K+</h2>
              <p>Active Users</p>
            </div>

            <div className="stat-box">
              <h2>99%</h2>
              <p>User Satisfaction</p>
            </div>
          </div>

          <button
            className="feature-btn"
            onClick={() => alert("Explore More Features")}
          >
            Explore Features
          </button>
        </div>

        <footer className="footer">
          <div className="footer-container">

            <div className="footer-section">
              <h3>Evernote Clone</h3>
              <p>
                Helping users organize notes and improve productivity.
              </p>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/service">Services</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/plans">Plans</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>Email: info@example.com</p>
              <p>Phone: +91 9876543210</p>
            </div>

          </div>

          <div className="footer-bottom">
            <p>© 2026 Evernote Clone. All Rights Reserved.</p>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Features;