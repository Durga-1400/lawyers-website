import React, { useState } from "react";
import "./About.css";
import { Link } from "react-router-dom";
import { Check, Shield, Landmark,Mail} from "lucide-react";

import { FaFacebook, FaGithub, FaLinkedin} from "react-icons/fa";

export default function About() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
    <>

    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About LegalPro</h1>
          <p className="about-hero-description">
            For over 25 years, we have been the trusted legal partner for individuals and businesses, committed to excellence and justice.
          </p>
        </div>
      </section>
<div class="practice-areas-container">
  <div class="practice-area-card">
    <h2 class="practice-area-title">About This Website</h2>
    <p class="practice-area-content">This comprehensive legal services website has been built using modern React.js...</p>
  </div>
  <div class="practice-area-card">
    <h2 class="practice-area-title">Our Legal Philosophy</h2>
    <p class="practice-area-content">At LegalPro, we believe that every client deserves personalized attention...</p>
  </div>
  <div class="practice-area-card">
    <h2 class="practice-area-title">Community Involvement</h2>
    <p class="practice-area-content">We are deeply committed to giving back to our community through pro bono work...</p>
  </div>
 
  <div class="practice-area-card">
    <h2 class="practice-area-title">Technology & Innovation</h2>
    <p class="practice-area-content">We leverage cutting-edge legal technology to provide efficient, cost-effective services...</p>
  </div>
</div>


      {/* Our Story Section */}
      <section className="story-section">
        <div className="story-container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                Founded in 1998, LegalPro has grown from a small local practice to a nationwide firm with expertise across various legal domains.
              </p>
              <p>
                We believe in building lasting relationships through trust, transparency, and relentless advocacy on behalf of those we serve.
              </p>
            </div>
            <div className="mission-card">
              <h3>Our Mission</h3>
              <ul className="mission-items">
                {[
                  { title: "Client Focused", desc: "We prioritize our clients' needs above all else." },
                  { title: "Integrity", desc: "Honesty and ethics guide every decision we make." },
                  { title: "Excellence", desc: "Delivering high-quality legal solutions consistently." },
                  { title: "Innovation", desc: "Embracing new approaches to better serve our clients." },
                ].map((item, idx) => (
                  <li key={idx} className="mission-item">
                    <Check className="mission-icon" />
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="info-section">
        <div className="info-header">
          <h2 className="info-title">Detailed Information</h2>
          <p className="info-description">Learn more about our firm’s key areas of expertise and commitments.</p>
        </div>
        <div className="accordion-container">
          {[
            { title: "Corporate Law", content: "We advise businesses on legal matters including mergers, acquisitions, compliance, and contracts." },
            { title: "Family Law", content: "Offering compassionate and expert counsel on divorce, custody, and adoption issues." },
            { title: "Criminal Defense", content: "Protecting the rights of those accused, ensuring fair representation and justice." },
            { title: "Estate Planning", content: "Helping clients prepare wills, trusts, and manage their assets for the future." },
          ].map((item, idx) => (
            <div key={idx} className="accordion-item">
              <button
                className="accordion-trigger"
                onClick={() => toggleAccordion(idx)}
                aria-expanded={openIndex === idx}
              >
                {item.title}
              </button>
              {openIndex === idx && (
                <div className="accordion-content" role="region">
                  <p>{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-header">
          <h2>Our Impact</h2>
          <p>Numbers that showcase our dedication and success.</p>
        </div>
        <div className="stats-grid">
          {[
            { number: "100+", label: "Experienced Lawyers", description: "Seasoned professionals committed to your case." },
            { number: "5000+", label: "Clients Served", description: "Individuals and businesses across the nation." },
            { number: "95%", label: "Success Rate", description: "Proven track record in winning cases and settlements." },
            
          ].map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-description">{stat.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="values-header">
          <h2 className="values-title">Our Core Values</h2>
          <p className="values-description">
            Integrity, dedication, and innovation form the backbone of LegalPro’s mission.
          </p>
        </div>
        <div className="values-grid">
          {[
            { icon: <Shield size={24} />, title: "Integrity", description: "We operate with honesty and uphold the highest ethical standards." },
            { icon: <Landmark size={24} />, title: "Dedication", description: "Committed to client success and thorough legal advocacy." },
            { icon: <Shield size={24} />, title: "Innovation", description: "We embrace new technologies and approaches to improve outcomes." },
          ].map((value, idx) => (
            <div key={idx} className="value-card">
              <div>{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
     <footer style={{ 
      background: "#222", 
      color: "#eee", 
      padding: "2rem 1rem", 
      textAlign: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2rem" }}>
        
        {/* About Section */}
        <div style={{ flex: "1 1 250px", textAlign: "left" }}>
          <h3 style={{ marginBottom: "1rem", color: "#f0a500" }}>About LegalPro</h3>
          <p>
            Trusted legal services for individuals and businesses since 1998. We are committed to integrity, excellence, and innovation.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1 1 150px", textAlign: "left" }}>
          <h3 style={{ marginBottom: "1rem", color: "#f0a500" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="/about" style={{ color: "#eee", textDecoration: "none" }}>About Us</a></li>
            <li><a href="/services" style={{ color: "#eee", textDecoration: "none" }}>Services</a></li>
            <li><a href="/cases" style={{ color: "#eee", textDecoration: "none" }}>Cases</a></li>
            <li><a href="/contact" style={{ color: "#eee", textDecoration: "none" }}>Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={{ flex: "1 1 250px", textAlign: "left" }}>
          <h3 style={{ marginBottom: "1rem", color: "#f0a500" }}>Contact Us</h3>
          <p>Email: <a href="mailto:info@legalpro.com" style={{ color: "#eee", textDecoration: "none" }}>info@legalpro.com</a></p>
          <p>Phone: <a href="tel:+1234567890" style={{ color: "#eee", textDecoration: "none" }}>+91 9876543210</a></p>
          <p>Address: 123 Main St, Suite 400, NRT</p>
        </div>

        {/* Social Media */}
        <div style={{ flex: "1 1 150px", textAlign: "left" }}>
          <h3 style={{ marginBottom: "1rem", color: "#f0a500" }}>Follow Us</h3>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="https://facebook.com/legalpro" target="_blank" rel="noopener noreferrer" style={{ color: "#eee" }}>
              <FaFacebook size={24} />
            </a>
            <a href="https://github.com/Durga-1400" target="_blank" rel="noopener noreferrer" style={{ color: "#eee" }}>
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/durgabhavani-tumma-14b29028b/" target="_blank" rel="noopener noreferrer" style={{ color: "#eee" }}>
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:info@legalpro.com" style={{ color: "#eee" }}>
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      <hr style={{ margin: "2rem 0", borderColor: "#444" }} />
      
      <p style={{ fontSize: "0.9rem" }}>
        © 2025 LegalPro. All rights reserved. 
      </p>
    </footer>
    </>
  );
}
