import React from "react";
import "../styles/works.css";
  import { useEffect } from "react";

  import works from "../assets/works.png";
  import img1 from "../assets/img1.png";
  import img2 from "../assets/img2.png";
  import img3 from "../assets/img3.png";
  import img4 from "../assets/img4.png";


  


export default function Works() {




useEffect(() => {
  const cards = document.querySelectorAll(".work-card.animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    { threshold: 0.2 } // 20% visible triggers animation
  );

  cards.forEach((card) => observer.observe(card));

  return () => {
    cards.forEach((card) => observer.unobserve(card));
  };
}, []);

  const worksData = [
    {
      img : img3,
      title: "Friends Finance",
      description: "We built Gramtally for Friends Finance Pvt Ltd to simplify chit fund, loan, and repayment management. It automates calculations, tracks member data, and provides clear reports reducing paperwork and improving accuracy.",
    },
    {
      img : img2,
      title: "Ajan Finance",
      description: "For AJAN Finance, we customized Gramtally to manage vehicle loans, EMI schedules, and customer accounts. It automates tracking, reminders, and reports improving loan recovery, accuracy, and efficiency.",
    },
    {
      img : img4,
      title: "Nithura Finance",
      description: "For Nithura Auto Consultancy and Finance, we customized Gramtally to manage vehicle loans, EMI schedules, and customer accounts. It automates tracking, reminders, and reports improving loan recovery, accuracy, and efficiency.",
    },
    {
      img : img1,
      title : "The Event Spixs",
      description : "For The Event Spixs, we developed software to manage client accounts and budget plans. It streamlines accounting, tracks expenses, and helps plan events efficiently.",
    },

  ];


  const upcoming = [
    {
      title : "Cloud-based Software Solutions",
      description : "  Highly scalable cloud applications designed to automate workflow,reduce manual errors, and integrate seamlessly with business systems.",
    },
    {
      title : "Inventory Management Software",
      description : "Smart stock control software with real-time tracking, automated alerts,reports, purchase & sales insights.",
    },
    {
      title : "Booking & Reservation Software",
      description : " A complete scheduling and reservation system for salons, resorts,events, and service businesses.",
    }
  ]

  return (
    <section className="works-section">

      {/* Hero Section */}
      <div className="works-hero">

        {/* LEFT SIDE */}
        <div className="works-hero-left">
          <h2 className="works-title">
            Delivering <span>High-Quality Projects</span> That Make an Impact
          </h2>

          <p className="works-subtitle">
            From custom software to cloud solutions, here are some of the successful
            projects crafted for our clients with passion and precision.
          </p>

          <button
            className="btn-projects"
            onClick={() => {
              const section = document.getElementById("projects-section");
              section.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Our Projects →
          </button>
        </div>

        {/* RIGHT SIDE — Video */}
        <div className="works-hero-right">
        <img src={works} alt="Woks" />
      </div>
      </div>

      {/* SEPARATE PROJECTS SECTION */}
      <section id="projects-section" className="projects-section">
        <h2 className="projects-main-title">Our Projects</h2>

        <div className="works-grid">
  {worksData.map((work, index) => (
    <div className="work-card animate" key={index}>
      <img src={work.img} alt={work.title} className="work-image" />
      <h3 className="work-title">{work.title}</h3>
      <p className="work-description">{work.description}</p>
    </div>
  ))}
</div>
      </section>

      {/* UPCOMING PROJECTS SECTION */}
<section id="upcoming-projects" className="upcoming-section">
  <h2 className="projects-main-title">Upcoming Projects</h2>

  <div className="works-grid">
    {upcoming.map((up, index) => (
    <div className="work-card animate" key={index}>
      <h3 className="work-title">{up.title}</h3>
      <p className="work-description">{up.description}</p>
    </div>
    ))}




  </div>
</section>


    </section>
  );
}
