import { socials } from '../data/site';

/* Brand marks are drawn here because current Lucide releases no longer include them. */
const icons = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" /></>,
  facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.500V9H6.500v4H9v8h4v-8h2.500l.5-4h-3V7a1 1 0 0 1 1-1h2z" />,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
};

export default function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <ul className="socials">
      {(Object.keys(icons) as (keyof typeof icons)[]).map((k) => (
        <li key={k}>
          <a href={socials[k]} target="_blank" rel="noreferrer" aria-label={`${k} (opens in a new tab)`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{icons[k]}</svg>
            {labels && <span>{k}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
