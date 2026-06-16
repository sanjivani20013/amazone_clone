import React from "react";
import hero from "../../../assets/notee.png";
import "./aboutus.css";

const Aboutus = () => {
  const handleLearnMore = () => {
    alert("Thank you for visiting Evernote!");
  };

  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="overlay">

        {/* About Section */}
        <div className="content">
          <h1 className="about-title">About Evernote</h1>

          <p className="about-text">
            Evernote is a smart note-taking application that helps users
            organize ideas, tasks, and important information in one secure
            place. Whether you are a student, professional, or business owner,
            Evernote helps you stay productive and organized.
          </p>

          {/* Features */}
          <h2 className="section-title">Our Features</h2>

          <div className="feature-container">
            <div className="feature-card">
              <h3>📝 Smart Notes</h3>
              <p>Create, edit, and organize notes easily.</p>
            </div>

            <div className="feature-card">
              <h3>☁️ Cloud Sync</h3>
              <p>Access your notes from any device anytime.</p>
            </div>

            <div className="feature-card">
              <h3>🔍 Quick Search</h3>
              <p>Find important notes instantly.</p>
            </div>

            <div className="feature-card">
              <h3>🔒 Secure Storage</h3>
              <p>Your data is protected and safe.</p>
            </div>
          </div>

          {/* Mission */}
          <h2 className="section-title">Our Mission</h2>

          <p className="about-text">
            Our mission is to help people stay organized, productive,
            and focused by providing a simple, powerful, and reliable
            note management platform.
          </p>

          {/* Statistics */}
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
              <p>User Satisfaction</p>
            </div>
          </div>

          <button
            className="about-btn"
            onClick={handleLearnMore}
          >
            Learn More
          </button>
        </div>

        {/* Footer */}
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

export default Aboutus;