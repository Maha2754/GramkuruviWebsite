import React from "react";
import "../styles/about.css";
import aboutImage from "../assets/about-image.png";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function About() {

  const navigate = useNavigate();

const handlecontactClick = () => {
    navigate("/contact");
  };

  useEffect(() => {
    const faders = document.querySelectorAll(".fade-in");

    const appearOnScroll = () => {
      faders.forEach(fader => {
        const top = fader.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) { // trigger 100px before
          fader.classList.add("show");
        }
      });
    };

    window.addEventListener("scroll", appearOnScroll);
    appearOnScroll(); // check on load too

    return () => window.removeEventListener("scroll", appearOnScroll);
  }, []);

  return (
    <>
    <section className="about-section">

      {/* TOP TITLE SECTION */}
      <div className="about-hero fade-in">
        <div className="about-hero-bg">
          <h1 className="about-title"><span>About Us</span></h1>
          <p className="about-subtitle">
            We are a service-based software company creating custom, user-friendly solutions that help businesses work smarter and grow faster.
          </p>
        </div>
      </div>

      {/* OUR STORY SECTION */}
      <div className="about-content fade-in">
        <div className="about-left">
          <h2><span>Our Story</span></h2>
          <p className="para">
            Founded in 2025, GramKuruvi started with a simple mission to build smart and scalable software that solves real business challenges. Our team saw the need for reliable, customized solutions, and we stepped in to bridge that gap.
          </p>
          <p className="para">
            What began with a small group of passionate developers has grown into a dedicated team delivering modern, high-quality digital solutions. Today, we help businesses work smarter and move faster with technology they can trust.
          </p>
        </div>
        <div className="about-right">
          <img src={aboutImage} alt="Our Team" />
        </div>
      </div>

      {/* OUR Vision MISSION and values FULL WIDTH */}
      <div className="mission-section">
        <h2 className="mission-heading">
          Our <span>M</span>ission <span>V</span>ision and <span>V</span>alue
        </h2>

        <div className="mission-content">
          {/* LEFT SIDE */}
          <div className="mission-left">
            <p>At GRAMKURUVI Pvt Ltd, we turn ideas into reality with smart solutions,
              make digitalisation simple for all businesses,
              and deliver quality work guided by our core values of trust, innovation, and excellence.
            </p>

            {/* Image at the bottom */}
            <div className="mission-left-image">
              <img src="./images/miss.png" alt="Mission Illustration" />
            </div>
          </div>

          {/* RIGHT SIDE - Scrollable Box */}
          <div className="mission-right scroll-box">
            <h3>Mission Statement</h3>
            <ul>
              <li>To create customised software that fits each client’s needs perfectly without high costs or technical complexity.</li>
              <li>To make digital tools easy to use, reliable and practical so businesses can smoothly move away from manual processes.</li>
              <li>To ensure small and medium businesses get the same digital advantages usually available only to large enterprises.</li>
              <li>To build long-term partnerships by providing continuous improvements, support and scalable solutions as our clients grow.</li>
              <li>To always deliver value through honest communication, transparency and dependable service.</li>
            </ul>

            <h3>Vision</h3>
            <ul>
              <li>Help every business, big or small, confidently step into the digital world.</li>
              <li>Make digitalisation simple, meaningful, and accessible for everyone.</li>
              <li>Enable companies to work smarter using modern technology.</li>
              <li>Support faster business growth through digital solutions.</li>
              <li>Assist in better decision-making using data-driven tools.</li>
            </ul>

            <h3>Core Values</h3>
            <ul>
              <li><strong>Affordability</strong> – Technology should empower businesses, not burden them.</li>
              <li><strong>Innovation</strong> – We continuously explore new ideas to build smarter solutions.</li>
              <li><strong>Integrity</strong> – We keep our promises and work with honesty.</li>
              <li><strong>Client-Centricity</strong> – Every solution starts with understanding the client’s real needs.</li>
              <li><strong>Scalability</strong> – We build solutions that grow along with the business.</li>
              <li><strong>Excellence</strong> – We deliver with care, quality and attention to detail.</li>
            </ul>


          </div>
        </div>
      </div>



      <div className="about-cta-light fade-in">
        <div className="cta-left">
          <h2>Ready to Build Something Amazing?</h2>
          <p>Let’s build smart digital solutions that help your business grow.</p>
          <button className="btn-primary1" onClick={handlecontactClick}>Start Your Project Today →</button>
        </div>
        <div className="cta-right">
          <div className="cta-info">
            <h3>Fast & Reliable Support</h3>
            <p>Our team stays connected with you throughout the project, offering timely updates and quick assistance whenever you need it.</p>
          </div>
          <div className="cta-info">
            <h3>Expert Guidance</h3>
            <p>Get a free strategic session where we understand your goals and guide you with the best possible digital roadmap.</p>
          </div>
        </div>
      </div>

    </section>
    </>
  );
}
