import React from "react";
import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contact-section">

      {/* LEFT INFO SIDE */}
      <div className="contact-left">
        <h1 className="contact-title">
          Get in <span>Touch</span>
        </h1>

        <p className="contact-subtext">
          We’re here to help you with your projects, ideas, or questions.  
          Reach out anytime our team replies within 24 hours.
        </p>

        <div className="contact-details">
          <div className="detail-box">
            <h3>Email</h3>
            <p>✉️ careers@gramkuruvi.com</p>
          </div>

          <div className="detail-box">
            <h3>Phone</h3>
            <p>📞 +91 9176237622</p>
          </div>

          <div className="detail-box">
            <h3>Office</h3>
            <p>📍 No 280, velachery main road, rajikilpakkam chennai-600073</p>
          </div>
        </div>
      </div>

      {/* RIGHT FORM SIDE */}
      <div className="contact-right">
        <form className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea placeholder="Tell us about your project..." />
          </div>

          <button className="btn-primary form-btn">Send Message →</button>
        </form>
      </div>

    </section>
  );
}
