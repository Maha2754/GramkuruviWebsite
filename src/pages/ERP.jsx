import React from "react";
import "../styles/erp.css"; // ERP specific CSS


import { useNavigate } from "react-router-dom";


import { useRef } from "react";

export default function ERP() {

   const scrollRef = useRef(null);

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const navigate = useNavigate();


  const handlecontactClick = () => {
    navigate("/contact");}

     const handleExploreClick = () => {
    navigate("/services", {
      state: { scrollTo: "all-services" },
    });
  };


  return (
    <section className="erp-section">

      {/* SECTION 1 — INTRO BLOCK */}
      <div className="erp-intro">
        
        {/* LEFT CONTENT */}
        <div className="erp-left">
          <h1 className="erp-title">
           <span>ERP Software</span> <br /> Streamline Your Business
          </h1>
          <p className="erp-desc">
            At GramKuruvi, our ERP software simplifies your operations, integrates all departments, and empowers your team to work smarter and grow faster.
          </p>

          <button className="erp-primary-btn" onClick={handlecontactClick}>Get Started →</button>
          <button className="erp-btn-outline" onClick={handleExploreClick}>
            Explore Services
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="erp-right">
          <img src="/images/erp-image.png" alt="Web Scraping" />
        </div>

      </div>


      <div className="erp-scroll-wrapper">
      <h2 className="erp-scroll-title">ERP Software Services</h2>

      <div className="erp-scroll-container" ref={scrollRef}>

        <div className="erp-scroll-card">
          <div className="erp-icon">💡</div>
          <h3>Consultation</h3>
          <p>Analyze your business needs and recommend ERP solutions.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">⚙️</div>
          <h3>Implementation</h3>
          <p>Install and set up ERP software for your company.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">✏️</div>
          <h3>Customization</h3>
          <p>Modify ERP features to match your unique business requirements.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">🔗</div>
          <h3>Integration</h3>
          <p>Connect ERP with other systems like CRM, accounting, or e-commerce.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">🗃️</div>
          <h3>Data Migration</h3>
          <p>Transfer and clean data from old systems to the new ERP.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">🎓</div>
          <h3>Training</h3>
          <p>Teach staff how to use ERP modules efficiently.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">🛠️</div>
          <h3>Support & Maintenance</h3>
          <p>Provide ongoing help, updates, and bug fixes.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">☁️</div>
          <h3>Cloud Hosting</h3>
          <p>Manage ERP hosting, backups, and security.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">✅</div>
          <h3>Testing & QA</h3>
          <p>Ensure ERP functions properly before going live.</p>
        </div>

        <div className="erp-scroll-card">
          <div className="erp-icon">📜</div>
          <h3>License & Compliance</h3>
          <p>Maintain software licenses and regulatory compliance.</p>
        </div>

      </div>

      <div className="erp-scroll-hint" onClick={scrollRight}>
        <span>Scroll →</span>
      </div>
    </div>
    </section>
  );
}
