import React from "react";
import "../styles/footer.css";
import logo from "../assets/gramkuruvi-logo.png";
import { useNavigate } from "react-router-dom";

export default function Footer() {

     const navigate = useNavigate();
    
    const handlecontactClick = () => {
        navigate("/contact");
      };
      const handleaboutClick = () => {
        navigate("/about");
      };
      const handleserviceClick = () => {
        navigate("/services", {
      state: { scrollTo: "all-services" },
    });
      };
      const handlehomeClick = () => {
        navigate("/");
      };
      const handleworkClick = () => {
        navigate("/works");
      };
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* LEFT SIDE - Logo & About */}
        <div className="footer-left">
          <img src={logo} alt="Company Logo" className="footer-logo" />
          <p className="footer-about">
            GramKuruvi is dedicated to providing innovative software solutions,
            digital marketing, and cloud-based services to help businesses grow.
          </p>
        </div>

        {/* CENTER - Quick Links */}
        <div className="footer-center">
          <h3>Quick Links</h3>
          <ul>
            <li><a onClick={handlehomeClick}>Home</a></li>
            <li><a onClick={handleserviceClick}>Services</a></li>
            <li><a onClick={handleworkClick}>Works</a></li>
            <li><a onClick={handleaboutClick}>About</a></li>
            <li><a onClick={handlecontactClick}>Contact</a></li>
          </ul>
        </div>

        {/* RIGHT SIDE - Contact Info */}
        <div className="footer-right">
          <h3>Contact Us</h3>
          <p>📍 No 280, velachery main road, rajikilpakkam chennai-600073</p>
          <p>✉️ Email: careers@gramkuruvi.com</p>
          <p>📞 Phone: +91 9176237622</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 GramKuruvi. All rights reserved.</p>
      </div>
    </footer>
  );
}
