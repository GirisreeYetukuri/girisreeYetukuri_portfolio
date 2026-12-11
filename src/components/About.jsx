import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const highlights = [
    { number: '6+', label: 'Years building for the web' },
    { number: '5', label: 'Companies across finance, healthcare & enterprise' },
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-subtitle">01 / Who I Am</p>
          <h2 className="section-title">Building systems people can trust.</h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <p>
              I’m a UI/UX React Developer focused on making complex software feel clear. My work spans enterprise
              finance, healthcare technology, and internal platforms—from scenario-based forecasting workflows
              to real-time medical device logistics.
            </p>
            <p>
              I specialize in React, React Native, and TypeScript, and bring Figma prototyping, reusable component
              systems, accessibility, microfrontends, and measurable performance into the engineering process.
              Good frontend work is where strong interaction design and reliable architecture meet.
            </p>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            {highlights.map((item) => (
              <div className="highlight-item" key={item.label}>
                <div className="highlight-number">{item.number}</div>
                <div className="highlight-label">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
