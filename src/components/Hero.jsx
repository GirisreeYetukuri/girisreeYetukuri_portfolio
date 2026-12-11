import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const reveal = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-ambient" aria-hidden="true">
        <span className="ambient-orb ambient-orb-primary" />
        <span className="ambient-orb ambient-orb-coral" />
        <span className="ambient-orb ambient-orb-violet" />
      </div>

      <motion.div
        className="hero-content container"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.09, delayChildren: 0.12 }}
      >
        <motion.div className="hero-status" variants={reveal} transition={{ duration: 0.45 }}>
          <span className="status-dot" aria-hidden="true" />
          Building enterprise workflows at Freddie Mac
        </motion.div>

        <motion.p className="hero-kicker" variants={reveal} transition={{ duration: 0.45 }}>
          Hello, I'm
        </motion.p>

        <motion.h1 id="hero-title" className="hero-name" variants={reveal} transition={{ duration: 0.55 }}>
          Girisree <span>Yetukuri.</span>
        </motion.h1>

        <motion.p className="hero-title" variants={reveal} transition={{ duration: 0.55 }}>
          UI/UX React Developer <span>•</span> Frontend Architect
        </motion.p>

        <motion.p className="hero-description" variants={reveal} transition={{ duration: 0.55 }}>
          I design and build scalable React experiences—from scenario-driven financial workflows and dense data grids
          to accessible healthcare platforms—with 6 years of experience across React, TypeScript, Figma, and microfrontends.
        </motion.p>

        <motion.div className="hero-proof" variants={reveal} transition={{ duration: 0.55 }}>
          <div>
            <strong>6+</strong>
            <span>Years of frontend experience</span>
          </div>
          <div>
            <strong>85%</strong>
            <span>Test coverage at Freddie Mac</span>
          </div>
          <div>
            <strong>5</strong>
            <span>Companies across finance, healthcare & enterprise</span>
          </div>
        </motion.div>

        <motion.div className="hero-actions" variants={reveal} transition={{ duration: 0.55 }}>
          <a
            className="btn-primary"
            href="/Girisree_Yetukuri_Resume%20(1).pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload aria-hidden="true" />
            <span>Download Resume</span>
          </a>
          <a className="btn-secondary" href="#contact">
            <FiMail aria-hidden="true" />
            <span>Get in Touch</span>
          </a>
        </motion.div>

        <motion.div className="hero-location" variants={reveal} transition={{ duration: 0.55 }}>
          <span aria-hidden="true">●</span> Sterling, Virginia
        </motion.div>
      </motion.div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About section">
        <span>Explore</span>
        <FiArrowDown aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
