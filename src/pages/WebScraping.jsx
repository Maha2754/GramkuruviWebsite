import React from "react";
import "../styles/webscraping.css";
import { useNavigate } from "react-router-dom";


export default function WebScraping() {


  const scrollRight = () => {
  const container = document.querySelector(".ws-scroll-container");
  if (container) {
    container.scrollBy({ left: 300, behavior: "smooth" });
  }
};
const navigate = useNavigate();


const handlecontactClick = () => {
    navigate("/contact")
  };

  return (
    <section className="webscrape-section">

      {/* SECTION 1 — INTRO BLOCK */}
      <div className="ws-intro">
        
        {/* LEFT CONTENT */}
        <div className="ws-left">
          <h1 className="ws-title">
            Web Scraping <span>Services</span>
          </h1>
          <p className="ws-desc">
            Automate data collection from any website with accuracy, speed, and clean formatting.
            Get structured data for analytics, business insights, or automation.
          </p>

          <button className="ws-primary-btn" onClick={handlecontactClick}>Get Started →</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="ws-right">
          <img src="/images/webscraping-illustration.png" alt="Web Scraping" />
        </div>

      </div>


{/* SECTION 2 — HORIZONTAL SCROLL CARDS */}
<div className="ws-scroll-wrapper">
  <h2 className="ws-scroll-title">Our Web Scraping Services</h2>

  <div className="ws-scroll-container">

    <div className="ws-scroll-card">
      <div className="ws-icon">🗂️</div>
      <h3>Data Extraction</h3>
      <p>Extract clean and structured data from any website efficiently.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">💰</div>
      <h3>Price Monitoring</h3>
      <p>Track competitor prices daily and get real-time insights.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">📩</div>
      <h3>Lead Generation Scraping</h3>
      <p>Collect emails, business details, and prospects automatically.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">📊</div>
      <h3>Market Research Data</h3>
      <p>Scraped data transformed into useful market intelligence.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">⏱️</div>
      <h3>Real-Time Data Feeds</h3>
      <p>Live scraping for stocks, crypto, sports & fast-changing info.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">🤖</div>
      <h3>Web Automation Bots</h3>
      <p>Auto login, form filling and workflow automation.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">🔗</div>
      <h3>Custom Scraping API</h3>
      <p>Deliver data via API routes like /api/products or /api/prices.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">🧹</div>
      <h3>Data Cleaning</h3>
      <p>Remove duplicates, junk and format data to CSV/Excel/JSON.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">☁️</div>
      <h3>Cloud Data Storage</h3>
      <p>Save data into Cloud DB, Sheets, Firebase or AWS storage.</p>
    </div>

    <div className="ws-scroll-card">
      <div className="ws-icon">🛡️</div>
      <h3>Anti-Bot Handling</h3>
      <p>IP rotation, captcha bypass, headless scraping & proxy setup.</p>
    </div>

  </div>

  <div className="ws-scroll-hint" onClick={scrollRight}>
  <span>Scroll →</span>
</div>


</div>

      
    </section>

    
  );
}
