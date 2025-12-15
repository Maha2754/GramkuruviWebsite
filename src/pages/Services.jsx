import React, { useEffect, useRef } from "react";
import "../styles/services.css";
import placeholderImage from "../assets/placeholderImage.png";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";


import step1 from "../assets/step1.png";
import step2 from "../assets/step2.png";
import step3 from "../assets/step3.png";
import step4 from "../assets/step4.png";
import step5 from "../assets/step5.png";

import custom from "../assets/custom.png";
import web from "../assets/web&mob.png";
import ui from "../assets/Ui&UX.png";
import Ai from "../assets/Ai.png";
import cloud from "../assets/cloud&devops.png";
import digital from "../assets/digital.png";
import content from "../assets/content.png";
import digitalstrategy from "../assets/digitalstrategy.png";

export default function Services() {

  const navigate = useNavigate();


  const handlecontactClick = () => {
    navigate("/contact")
  };
  const procedureSteps = [
    { img: step1, title: "Project Confirmation", desc: "After proposal approval, client receives invoice and project timeline." },
    { img: step2, title: "Design / Prototype", desc: "UI/UX design or initial prototype shared for feedback." },
    { img: step3, title: "Development", desc: "Backend + Frontend + Integration with progress demo." },
    { img: step4, title: "Testing & Delivery", desc: "Testing, bug fixes, optimization, and deployment." },
    { img: step5, title: "Post-Launch Support", desc: "1–2 months of support and maintenance." },
  ];

  const servicesData = [
    { img: custom, title: "Custom Software Development", description: "Build scalable and efficient software tailored to your business needs." },
    { img: web, title: "Web & Mobile App Development", description: "Develop high-performance web and mobile applications with intuitive UX." },
    { img: ui, title: "UI & UX Design", description: "Design intuitive, visually appealing interfaces that make every interaction seamless." },
    { img: Ai, title: "AI & Automation", description: "Implement intelligent solutions and automate workflows for efficiency." },
    { img: cloud, title: "Cloud & DevOps Solutions", description: "Deploy, monitor, and maintain your infrastructure with cloud expertise." },
    { img: digital, title: "Digital Marketing", description: "Boost your online presence and grow your audience with data-driven campaigns." },
    { img: content, title: "Content Writing & Branding", description: "Create compelling content and build a strong brand identity." },
    { img: digitalstrategy, title: "Digital Strategy", description: "Plan and execute effective digital strategies to achieve your business goals." },
  ];

  const location = useLocation();
  const cardsRef = useRef([]);
  const stepsRef = useRef([]);
  const arrowsRef = useRef([]);

  useEffect(() => {
    // Scroll to all-services if passed via state
    if (location.state?.scrollTo === "all-services") {
      const section = document.getElementById("all-services");
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 } // 20% visible triggers animation
    );

    // Observe service cards
    cardsRef.current.forEach((card) => card && observer.observe(card));

    // Observe procedure steps
    stepsRef.current.forEach((step) => step && observer.observe(step));

    // Observe arrows
    arrowsRef.current.forEach((arrow) => arrow && observer.observe(arrow));

    return () => observer.disconnect();
  }, [location]);

  return (
    <>
      {/* HERO SECTION */}
      <section className="services-hero">
        <div className="services-left">
          <h1 className="services-title">
            Transforming Ideas into <span>Digital Solutions</span>
          </h1>
          <p className="services-text">
            From web apps to cloud integrations, Gramkuruvi delivers innovative IT services that help your business grow and stay ahead.
          </p>
          <ul className="services-list">
            <li>💻 Custom Software Development</li>
            <li>📱 Web & Mobile Applications</li>
            <li>☁️ Cloud Solutions</li>
            <li>🧠 IT Consulting</li>
          </ul>
          <div className="services-buttons">
            <button
              className="btn-primary"
              onClick={() => document.getElementById("all-services").scrollIntoView({ behavior: "smooth" })}
            >
              Explore All Services →
            </button>
            <button
              className="btn-outline"
              onClick={() => document.getElementById("our-procedures")?.scrollIntoView({ behavior: "smooth" })}
            >
              Our Procedures
            </button>
          </div>
        </div>
        <div className="services-right">
          <img src={placeholderImage} alt="Gramkuruvi Services" />
        </div>
      </section>

      {/* SERVICES LIST SECTION */}
      <section id="all-services" className="services-list-section">
        <h2>Our Services</h2>
        <div className="service-cards-wrapper">
          {servicesData.map((service, index) => (
            <div
              className="service-card"
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <img src={service.img} alt={service.title} className="service-icon" />
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT PROCEDURE SECTION */}
      <section id="our-procedures" className="gk-workflow">
        <h2 className="workflow-title">Our Project Procedures</h2>
        <div className="workflow-container">
          {procedureSteps.map((step, index) => (
            <React.Fragment key={index}>
              <div
                className="step"
                ref={(el) => (stepsRef.current[index] = el)}
              >
                <img src={step.img} alt={step.title} />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {index < procedureSteps.length - 1 && (
               <span className="workflow-arrow" ref={(el) => (arrowsRef.current[index] = el)}>→</span>

              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <div className="services-contact">
        <button
          className="btn-contact"
        onClick={handlecontactClick}>
          Contact Us <span style={{ fontWeight: "bolder" }}>→</span>
        </button>
      </div>
    </>
  );
}
