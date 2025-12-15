import React, { useRef } from "react";
import "../styles/pos.css";
import posImage from "../assets/pos-image.png";
import { useNavigate } from "react-router-dom";


export default function POS() {
  const scrollRef = useRef(null);

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const navigate = useNavigate();


  const handlecontactClick = () => {
    navigate("/contact")
  };

 const handleExploreClick = () => {
    navigate("/services", {
      state: { scrollTo: "all-services" },
    });
  };
  return (
    <section className="pos-section">

      {/* HERO / INTRO */}
      <div className="pos-intro">
        
        {/* LEFT CONTENT */}
        <div className="pos-left">
          <h1 className="pos-title">
           <span>POS Software</span> <br /> Simplify Your Business
          </h1>
          <p className="pos-desc">
  At GramKuruvi, our POS software streamlines sales, inventory, and customer management, making daily business operations smooth and efficient.          </p>

          <button className="pos-primary-btn" onClick={handlecontactClick}>Get Started →</button>
          <button className="pos-btn-outline" onClick={handleExploreClick}>
            Explore Services
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="pos-right">
          <img src={posImage} alt="POS Software Illustration" />
        </div>

      </div>

      {/* SCROLLABLE SERVICES */}
      <div className="pos-scroll-wrapper">
        <h2 className="pos-scroll-title">POS Software Services</h2>

        <div className="pos-scroll-container" ref={scrollRef}>

          <div className="pos-scroll-card">
            <div className="pos-icon">💵</div>
            <h3>Sales Management</h3>
            <p>Quick billing, invoice generation, and transaction tracking.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">📦</div>
            <h3>Inventory Control</h3>
            <p>Real-time stock tracking, low-stock alerts, and automatic updates.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">👥</div>
            <h3>Customer Management</h3>
            <p>Loyalty programs, customer profiles, and purchase history.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">🧑‍💼</div>
            <h3>Employee Management</h3>
            <p>Track staff performance, attendance, and permissions.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">🏬</div>
            <h3>Multi-Store Support</h3>
            <p>Manage multiple outlets from one dashboard.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">💳</div>
            <h3>Payment Integration</h3>
            <p>Accept cash, card, UPI, and digital wallets seamlessly.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">📊</div>
            <h3>Reports & Analytics</h3>
            <p>Daily, weekly, monthly sales, and inventory insights.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">🌐</div>
            <h3>Offline Mode</h3>
            <p>Continue operations without internet; auto-sync when online.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">☁️</div>
            <h3>Cloud Backup</h3>
            <p>Secure cloud storage for all transactions and data.</p>
          </div>

          <div className="pos-scroll-card">
            <div className="pos-icon">🖨️</div>
            <h3>Hardware Integration</h3>
            <p>Works with barcode scanners, receipt printers, and cash drawers.</p>
          </div>

        </div>

        <div className="pos-scroll-hint" onClick={scrollRight}>
          <span>Scroll →</span>
        </div>
      </div>

    </section>
  );
}
