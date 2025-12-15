import React from "react";
import "../styles/hero.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate(); // <-- YOU MISSED THIS LINE earlier

  const handleExploreClick = () => {
    navigate("/services", {
      state: { scrollTo: "all-services" },
    });
  };

  const handlecontactClick = () => {
    navigate("/contact")
  };

  return (
    <section className="hero-section">
      {/* LEFT SIDE CONTENT */}
      <div className="hero-left">
        <h1 className="hero-title">
           <span>Crafting Smart</span> <br /> Solutions for Your Dreams
        </h1>

        <p className="hero-text">
          Like a sparrow we dart, like clean code we chart, Gramkuruvi launches your ideas smart.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleExploreClick}>
            Explore Our Services →
          </button>

          <button className="btn-outline" onClick={handlecontactClick}>Contact Us</button>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hero-right">
        <img src="/images/sparrow.png" alt="Gramkuruvi Sparrow" />
      </div>
    </section>
  );
}
