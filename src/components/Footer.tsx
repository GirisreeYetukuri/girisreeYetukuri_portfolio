import React from 'react';
import { FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <p className="footer-logo">
              GY<span>.</span>
            </p>
            <p className="footer-tagline">
              Frontend engineering with clarity, accessibility, and care.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <div className="footer-section">
              <h2>Explore</h2>
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
            </div>
            <div className="footer-section">
              <h2>Connect</h2>
              <a href="mailto:ygirisree@gmail.com">Email</a>
              <a href="#education">Education</a>
              <a href="#contact">Contact</a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Girisree Yetukuri</p>
          <a
            className="footer-email"
            href="mailto:ygirisree@gmail.com"
            aria-label="Email Girisree Yetukuri"
          >
            <FiMail aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
