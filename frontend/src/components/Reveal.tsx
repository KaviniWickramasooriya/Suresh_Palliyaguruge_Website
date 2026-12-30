import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import type { Photo } from '../data/gallery';

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

/** Photograph with a curtain reveal and optional gentle parallax. */
export function Figure({ photo, className = '', sizes = '(max-width: 800px) 100vw, 50vw', position, parallax, eager }:
  { photo: Photo; className?: string; sizes?: string; position?: string; parallax?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  return (
    <div ref={ref} className={`figure ${className}`}>
      <motion.img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt={photo.alt} width={photo.width} height={photo.height}
        loading={eager ? 'eager' : 'lazy'} decoding="async"
        style={{ objectPosition: position, ...(parallax && !reduce ? { y, scale: 1.07 } : {}) }} />
      <motion.span className="curtain" aria-hidden="true" initial={{ scaleY: 1 }} whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.05 }} transition={{ duration: 1, ease: [0.7, 0, 0.2, 1] }} />
    </div>
  );
}
