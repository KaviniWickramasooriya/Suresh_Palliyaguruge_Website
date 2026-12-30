import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Button({ to, children, variant = 'gold' }: { to: string; children: string; variant?: 'gold' | 'light' | 'line' | 'dark' }) {
  const inner = <>{children}<ArrowUpRight size={16} aria-hidden="true" /></>;
  return to.startsWith('http')
    ? <a className={`btn ${variant}`} href={to} target="_blank" rel="noreferrer">{inner}</a>
    : <Link className={`btn ${variant}`} to={to}>{inner}</Link>;
}
