import React from "react";
import hero from "../../../assets/notee.png";
import "./plans.css";

const Plans = () => {
  const handlePlan = (plan) => {
    alert(`${plan} Plan Selected`);
  };

  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="overlay">

        <div className="content">
          <h1 className="about-title">Choose Your Plan</h1>

          <p className="about-text">
            Select the perfect plan that fits your needs and helps you
            stay organized, productive, and connected everywhere.
          </p>

          <div className="feature-container">

            <div className="feature-card">
              <h2>🆓 Free Plan</h2>
              <h3>₹0 / Month</h3>

              <p>Perfect for beginners.</p>

              <ul>
                <li>✅ Unlimited Notes</li>
                <li>✅ Mobile Access</li>
                <li>✅ Basic Storage</li>
              </ul>

              <button
                className="about-btn"
                onClick={() => handlePlan("Free")}
              >
                Get Started
              </button>
            </div>

            <div className="feature-card">
              <h2>⭐ Personal Plan</h2>
              <h3>₹199 / Month</h3>

              <p>Best for individual users.</p>

              <ul>
                <li>✅ Device Sync</li>
                <li>✅ Extra Storage</li>
                <li>✅ Smart Reminders</li>
              </ul>

              <button
                className="about-btn"
                onClick={() => handlePlan("Personal")}
              >
                Choose Plan
              </button>
            </div>

            <div className="feature-card">
              <h2>🚀 Professional Plan</h2>
              <h3>₹499 / Month</h3>

              <p>Ideal for teams and businesses.</p>

              <ul>
                <li>✅ Unlimited Storage</li>
                <li>✅ Team Collaboration</li>
                <li>✅ Priority Support</li>
              </ul>

              <button
                className="about-btn"
                onClick={() => handlePlan("Professional")}
              >
                Go Premium
              </button>
            </div>

          </div>

          <div className="stats">
            <div className="stat-box">
              <h2>10K+</h2>
              <p>Active Users</p>
            </div>

            <div className="stat-box">
              <h2>50K+</h2>
              <p>Notes Created</p>
            </div>

            <div className="stat-box">
              <h2>99%</h2>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="footer-container">

            <div className="footer-section">
              <h3>Evernote Clone</h3>
              <p>
                Helping users organize their work and ideas efficiently.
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

export default Plans;