import { monogram } from '../assets/logos/paths';
import wordWhite from '../assets/logos/text-1798612027199.png';

export function Monogram({ size = 40 }: { size?: number }) {
  return <svg width={size} height={size} viewBox={monogram.viewBox} fill="currentColor" aria-hidden="true"><path d={monogram.d} stroke="currentColor" strokeWidth="1.2" /></svg>;
}
export function Wordmark({ className = '' }: { className?: string }) {
  return <img className={`wordmark ${className}`} src={wordWhite} alt="Suresh Palliyaguruge" />;
}
