import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Header.css';

interface HeaderProps {
  scrolled: boolean;
}

const Header = ({ scrolled }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = ['About', 'Experience', 'Skills', 'Education', 'Contact'];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header-container">
        <button
          className="logo"
          type="button"
          aria-label="Return to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          GY<span>.</span>
        </button>

        <div className="header-actions">
          <nav
            id="primary-navigation"
            className={`nav ${isMenuOpen ? 'open' : ''}`}
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                className="nav-item"
                onClick={() => scrollToSection(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="availability"
            onClick={() => scrollToSection('Contact')}
          >
            <span aria-hidden="true" />
            Let’s talk
          </button>

          <button
            type="button"
            className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
