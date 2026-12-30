
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { nav } from '../data/site';
import { Monogram, Wordmark } from './Logo';
import SocialLinks from './SocialLinks';

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  const { pathname } = useLocation();

  // Detect page scrolling
  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  // Close mobile menu when changing pages
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Mobile menu accessibility and scroll locking
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const main = document.getElementById('main');
    main?.setAttribute('inert', '');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1200) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prev;
      main?.removeAttribute('inert');

      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const isSolidPage =
    pathname === '/about' || pathname === '/contact';

  return (
    <header
      className={`nav ${
        (solid || isSolidPage) && !open ? 'solid' : ''
      } ${open ? 'menu-open' : ''}`}
    >
      {/* Logo */}
      <Link
        to="/"
        className="brand"
        aria-label="Suresh Palliyaguru, home"
        onClick={() => setOpen(false)}
      >
        <Monogram size={44} />
        <Wordmark />
      </Link>

      {/* Desktop Navigation */}
      <nav className="nav-links" aria-label="Main">
        {nav.slice(0, -1).map(([to, label]) => (
          <NavLink key={to} to={to} end>
            {label}
          </NavLink>
        ))}

        <NavLink to="/contact" className="nav-cta">
          Contact
        </NavLink>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="burger"
        aria-expanded={open}
        aria-controls="menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Mobile"
            initial={{
              opacity: 0,
              y: -16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -16,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            {nav.map(([to, label], i) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={() => setOpen(false)}
              >
                <small>
                  {String(i + 1).padStart(2, '0')}
                </small>
                {label}
              </NavLink>
            ))}

            <SocialLinks />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
