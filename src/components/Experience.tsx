import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'UI/UX React Developer',
      company: 'Freddie Mac',
      location: 'Virginia / Enterprise environment',
      period: 'Jul 2026 — Present',
      summary: 'Building Mercury Plus, an enterprise workflow platform for planning, executing, monitoring, and reporting financial forecasting and modeling processes.',
      achievements: [
        'Implemented scenario setup, scheduling, and execution tracking across role-based React workflows.',
        'Built AG Grid and React Big Calendar views with Redux state, filtering, drag-and-drop, and backend API integration.',
        'Designed Figma prototypes and reusable MUI components for scenario forms, calendar views, and data-heavy workflows.',
        'Automated Jenkins builds and Docker deployments for consistent devbox releases across environments.',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Health Recovery Solutions',
      location: 'Hoboken, New Jersey · Remote',
      period: 'Nov 2023 — Jun 2026',
      summary: 'Cross-platform remote patient monitoring for medical device logistics across healthcare facilities.',
      achievements: [
        'Built React workflows with shared Redux Toolkit state and typed TypeScript models for cross-functional operations.',
        'Integrated REST APIs and WebSockets for real-time monitoring and alert synchronization.',
        'Improved responsiveness 40% and reduced build times 60% through React optimization and microfrontend architecture.',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Accenture',
      location: 'Bengaluru, India',
      period: 'Aug 2022 — Aug 2023',
      summary: 'Enterprise talent allocation platform for consultant assignments, availability, and resource utilization.',
      achievements: [
        'Built a modular React and TypeScript SPA for profiles, assignments, and analytics.',
        'Published a reusable Storybook component library and implemented drag-and-drop conflict detection.',
        'Reduced initial load time 30% through memoization and code splitting.',
      ],
    },
    {
      title: 'Junior React Developer',
      company: 'Nextbrain',
      location: 'Bengaluru, India',
      period: 'Aug 2021 — Jun 2022',
      summary: 'Internal request management SPA for workflow tracking, role-based operations, and real-time status updates.',
      achievements: [
        'Built responsive React interfaces with Hooks, Context API, and React Router.',
        'Integrated REST APIs and implemented validated role-based workflows.',
        'Delivered a SharePoint app with Active Directory authentication.',
      ],
    },
    {
      title: 'Frontend Intern',
      company: 'Terex Soft',
      location: 'Bengaluru, India',
      period: 'Jan 2021 — Jul 2021',
      summary: 'Learning management platform for courses, quizzes, assessments, and progress tracking.',
      achievements: [
        'Built course, quiz, and assignment experiences with React and Axios.',
        'Implemented dynamic course progress and form validation.',
        'Applied lazy loading and code splitting to improve page load times.',
      ],
    },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-subtitle">03 / Experience</p>
          <h2 className="section-title">From interfaces to systems.</h2>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.title}`}
              className="experience-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.18) }}
            >
              <div className="experience-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="experience-content">
                <header className="experience-header">
                  <div>
                    <p className="experience-company">{exp.company}</p>
                    <h3 className="experience-title">{exp.title}</h3>
                    <p className="experience-location">{exp.location}</p>
                  </div>
                  <p className="experience-period">{exp.period}</p>
                </header>

                <p className="experience-description">{exp.summary}</p>

                <ul className="experience-achievements">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
