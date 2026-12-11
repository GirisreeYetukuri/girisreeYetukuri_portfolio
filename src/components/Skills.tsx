import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Core Frontend',
      skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
      accent: 'mint',
    },
    {
      title: 'Architecture',
      skills: ['Microfrontends', 'Module Federation', 'Nx Monorepo', 'Component Libraries', 'Webpack', 'Vite'],
      accent: 'indigo',
    },
    {
      title: 'State & Data',
      skills: ['Redux', 'Redux Toolkit', 'React Query', 'Context API', 'GraphQL', 'REST', 'WebSockets'],
      accent: 'coral',
    },
    {
      title: 'UI, UX & Accessibility',
      skills: ['Figma', 'Material UI', 'Tailwind CSS', 'Storybook', 'AG Grid', 'React Big Calendar', 'WCAG 2.1'],
      accent: 'mint',
    },
    {
      title: 'Testing & Quality',
      skills: ['Jest', 'React Testing Library', 'Cypress', 'FitNesse', 'TDD', 'Code Reviews'],
      accent: 'indigo',
    },
    {
      title: 'Cloud & Delivery',
      skills: ['Azure', 'AWS', 'Docker', 'Jenkins', 'GitHub Actions', 'Azure DevOps', 'Git'],
      accent: 'coral',
    },
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-subtitle">02 / My Stack</p>
          <h2 className="section-title">A modern frontend toolkit.</h2>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.title}
              className={`skill-category skill-accent-${category.accent}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.15) }}
            >
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
