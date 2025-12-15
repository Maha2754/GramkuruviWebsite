import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Works from "./pages/Works";
import WebScraping from "./pages/WebScraping";
import DigitalMarketing from "./pages/DigitalMarketing";
import ERP from "./pages/ERP";
import POS from "./pages/POS";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
    <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/web-scraping" element ={<WebScraping />} />
        <Route path="/digital-marketing" element ={<DigitalMarketing />} />
        <Route path="/erp" element = {<ERP/>} />
        <Route path="/pos" element = {<POS />} />
        <Route path="/works" element={<Works />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
