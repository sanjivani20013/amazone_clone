import React from "react";
import hero from "../../../assets/notee.png";
import "./help.css";

const Helpearing = () => {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="overlay">

        <div className="content">
          <h1 className="help-title">Help & Learning Center</h1>

          <p className="help-text">
            Learn how to use Evernote effectively and improve your
            productivity with our easy-to-follow guides and tutorials.
          </p>

          <div className="feature-container">

            <div className="feature-card">
              <h3>👤 Create Account</h3>
              <p>Sign up and get started in minutes.</p>
            </div>

            <div className="feature-card">
              <h3>📝 Create Notes</h3>
              <p>Save ideas, tasks, and important information.</p>
            </div>

            <div className="feature-card">
              <h3>📂 Organize Notes</h3>
              <p>Use notebooks and tags for better management.</p>
            </div>

            <div className="feature-card">
              <h3>☁️ Sync Devices</h3>
              <p>Access your notes from anywhere.</p>
            </div>

            <div className="feature-card">
              <h3>🔍 Smart Search</h3>
              <p>Find notes quickly and easily.</p>
            </div>

            <div className="feature-card">
              <h3>🎓 Tutorials</h3>
              <p>Learn tips and tricks to boost productivity.</p>
            </div>

          </div>

          <div className="stats">
            <div className="stat-box">
              <h2>100+</h2>
              <p>Learning Guides</p>
            </div>

            <div className="stat-box">
              <h2>10K+</h2>
              <p>Happy Learners</p>
            </div>

            <div className="stat-box">
              <h2>24/7</h2>
              <p>Support Available</p>
            </div>
          </div>

          <button
            className="help-btn"
            onClick={() => alert("Welcome to Help Center")}
          >
            Start Learning
          </button>
        </div>

        <footer className="footer">
          <div className="footer-container">

            <div className="footer-section">
              <h3>Evernote Clone</h3>
              <p>Helping users stay organized and productive.</p>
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

export default Helpearing;