import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import './Education.css';

const Education = () => {
  return (
    <section className="education section" id="education">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-subtitle">04 / Education</p>
          <h2 className="section-title">Academic foundation.</h2>
        </motion.div>

        <motion.article
          className="education-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48 }}
        >
          <div className="education-icon" aria-hidden="true">
            <FiAward />
          </div>
          <div className="education-content">
            <p className="education-kicker">Master's degree</p>
            <h3 className="education-degree">Master of Science in Computer Science</h3>
            <p className="education-school">Rowan University</p>
            <p className="education-location">Glassboro, New Jersey</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Education;
