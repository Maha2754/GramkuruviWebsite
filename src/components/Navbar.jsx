import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/gramkuruvi-logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openProductsDropdown, setOpenProductsDropdown] = useState(false);

  const handleLinkClick = () => {
    setOpen(false);
    setOpenDropdown(false);
    setOpenProductsDropdown(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* LEFT LOGO + BRAND */}
        <div className="nav-left">
          <img src={logo} className="nav-logo" alt="Gramkuruvi Logo" />
          <span className="brand-name">
            <span className="brand-gram">GRAM</span>
            <span className="brand-kuruvi">KURUVI</span>
          </span>
        </div>

        {/* MAIN LINKS */}
        <nav className={open ? "nav-links open" : "nav-links"}>

          <Link to="/" onClick={handleLinkClick}>Home</Link>

          {/* SERVICES DROPDOWN */}
          <div className="nav-item-dropdown">
            <span
              className="dropdown-toggle"
              onClick={() => {
                setOpenDropdown(!openDropdown);
                setOpenProductsDropdown(false);
              }}
            >
              Services <span className={openDropdown ? "arrow rotate" : "arrow"}>▾</span>
            </span>

            <div className={openDropdown ? "dropdown-menu show" : "dropdown-menu"}>
              <Link to="/services" onClick={handleLinkClick}>All Services</Link>
              <Link to="/web-scraping" onClick={handleLinkClick}>Web Scraping</Link>
              <Link to="/digital-marketing" onClick={handleLinkClick}>Digital Marketing</Link>
            </div>
          </div>

          {/* PRODUCTS DROPDOWN */}
          <div className="nav-item-dropdown">
            <span
              className="dropdown-toggle"
              onClick={() => {
                setOpenProductsDropdown(!openProductsDropdown);
                setOpenDropdown(false);
              }}
            >
              Products <span className={openProductsDropdown ? "arrow rotate" : "arrow"}>▾</span>
            </span>

            <div className={openProductsDropdown ? "dropdown-menu show" : "dropdown-menu"}>
              <Link to="/erp" onClick={handleLinkClick}>ERP Software</Link>
              <Link to="/pos" onClick={handleLinkClick}>Point of Sale (POS)</Link>
            </div>
          </div>

          <Link to="/works" onClick={handleLinkClick}>Works</Link>
          <Link to="/about" onClick={handleLinkClick}>About</Link>
          <Link to="/contact" onClick={handleLinkClick}>Contact</Link>
        </nav>

        {/* MOBILE TOGGLE */}
        <button className="nav-toggle" onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
