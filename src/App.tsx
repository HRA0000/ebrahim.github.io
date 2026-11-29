import './App.css';
import Home from './Home';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';

function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profilePicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      if (profilePicRef.current) {
        profilePicRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="portfolio-container">
      <motion.nav
        className="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <span className={`hamburger-icon ${mobileMenuOpen ? 'open' : ''}`}>
            <span />
            <span />
            <span />
          </span>
        </button>

        <div className="desktop-nav-items">
          <motion.button
            className="nav-link"
            onClick={() => scrollToSection('home')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Home
          </motion.button>
          <motion.button
            className="nav-link"
            onClick={() => scrollToSection('projects')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            My Projects
          </motion.button>
          <motion.button
            className="nav-link"
            onClick={() => scrollToSection('skills')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Skills
          </motion.button>
          <motion.button
            className="nav-link"
            onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
        </div>

        <div className="nav-spacer" />

        <div className="nav-actions">
          <motion.button
            className="theme-switch-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            aria-label={theme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
          </motion.button>
          <motion.button
            className="lang-switch-btn"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              className="mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              aria-label="Mobile navigation"
            >
              <div className="mobile-sidebar-header">
                <span className="mobile-sidebar-title">Menu</span>
                <button
                  className="mobile-sidebar-close"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  ✕
                </button>
              </div>
              <div className="mobile-sidebar-links">
                <button className="nav-link" onClick={() => scrollToSection('home')}>
                  Home
                </button>
                <button className="nav-link" onClick={() => scrollToSection('projects')}>
                  My Projects
                </button>
                <button className="nav-link" onClick={() => scrollToSection('skills')}>
                  Skills
                </button>
                <button className="nav-link" onClick={() => scrollToSection('contact')}>
                  Contact Me
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Home lang={lang} profilePicRef={profilePicRef} />
    </div>
  );
}

export default App;
