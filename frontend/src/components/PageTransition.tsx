import { motion } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { pages } from '../data/seo';

export default function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pages[pathname.replace(/(.)\/$/, '$1')] ?? { title: 'Page not found | Suresh Palliyaguru', description: '' };
    document.title = meta.title;
    const set = (sel: string, v: string) => document.querySelector(sel)?.setAttribute('content', v);
    set('meta[name="description"]', meta.description);
    set('meta[property="og:title"]', meta.title);
    set('meta[property="og:description"]', meta.description);
  }, [pathname]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}
