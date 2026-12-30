import { Link } from 'react-router-dom';
import { nav } from '../data/site';
import { Monogram, Wordmark } from './Logo';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <Monogram size={72} />
      <Wordmark />
      <p className="eyebrow">Model · Actor · Creative</p>
      <p className="tagline">Presence. Passion. Purpose.</p>
      <nav aria-label="Footer">{nav.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      <SocialLinks />
      <small>© {new Date().getFullYear()} Suresh Palliyaguruge. All rights reserved.</small>
    </footer>
  );
}
