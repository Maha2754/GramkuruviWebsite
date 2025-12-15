import React from "react";
import "../styles/digitalmarketing.css";

import { useNavigate } from "react-router-dom";


export default function DigitalMarketing() {

const scrollRight = () => {
    const container = document.querySelector(".dm-scroll-container");
    if (container) {
      container.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const navigate = useNavigate();

const handlecontactClick = () => {
    navigate("/contact");
}

  return (

    <>
    <section className="dm-section">
{/* SECTION 1 — INTRO BLOCK */}
      <div className="dm-intro">
        
        {/* LEFT CONTENT */}
        <div className="dm-left">
          <h1 className="dm-title">
           <span>Digital</span> <br /> Marketing Services
          </h1>
          <p className="dm-desc">
              Grow your brand visibility, boost engagement, and drive more sales with proven data-driven strategies.
          </p>

          <button className="dm-primary-btn" onClick={handlecontactClick}>Get Started →</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="dm-right">
           <img src="images/digital-marketing.png" alt="Digital Marketing" />
        </div>

      </div>


     <div className="dm-scroll-wrapper">
      <h2 className="dm-scroll-title">Our Digital Marketing Services</h2>

      <div className="dm-scroll-container">

        <div className="dm-scroll-card">
          <div className="dm-icon">🔍</div>
          <h3>Search Engine Optimization (SEO)</h3>
          <p>Improve website ranking, keywords & content optimization, backlinks strategy.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">📱</div>
          <h3>Social Media Marketing (SMM)</h3>
          <p>Grow your social presence organically & with paid campaigns, content creation & engagement.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">💰</div>
          <h3>Pay-Per-Click Advertising (PPC)</h3>
          <p>Google Ads & social paid campaigns with ROI tracking & optimization.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">📝</div>
          <h3>Content Marketing</h3>
          <p>Blogs, articles, videos & nedmletters to build brand authority and traffic.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">📧</div>
          <h3>Email Marketing</h3>
          <p>Automated campaigns, lead nurturing & personalized engagement.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">🤝</div>
          <h3>Affiliate & Influencer Marketing</h3>
          <p>Collaborate with influencers & manage affiliate programs.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">💻</div>
          <h3>Web Design & Development</h3>
          <p>Responsive websites, landing pages & e-commerce setup with UX/UI optimization.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">📊</div>
          <h3>Analytics & Reporting</h3>
          <p>Track performance, conversions & improve strategies based on data.</p>
        </div>

        <div className="dm-scroll-card">
          <div className="dm-icon">🎥</div>
          <h3>Video & Multimedia Marketing</h3>
          <p>Promo videos, explainer videos & YouTube marketing with video SEO.</p>
        </div>

      </div>

      <div className="dm-scroll-hint" onClick={scrollRight}>
        <span>Scroll →</span>
      </div>

      </div>
    </section>
</>
    
  );
}
