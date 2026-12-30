import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { gallery } from '../data/gallery';

interface Props { items: typeof gallery; index: number; onIndex: (i: number) => void; onClose: () => void }

export default function ImageLightbox({ items, index, onIndex, onClose }: Props) {
  const item = items[index];
  const dialog = useRef<HTMLDivElement>(null);
  const many = items.length > 1;
  const step = (d: number) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.getElementById('root')?.setAttribute('inert', '');
    dialog.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.getElementById('root')?.removeAttribute('inert');
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return createPortal(
    <motion.div ref={dialog} className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} tabIndex={-1}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <button className="lb-close" aria-label="Close" onClick={onClose}><X /></button>
      <AnimatePresence mode="wait">
        <motion.img key={item.photo.full} src={item.photo.full} alt={item.photo.alt}
          initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          drag={many ? 'x' : false} dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => { if (info.offset.x < -60) step(1); else if (info.offset.x > 60) step(-1); }}
          onClick={(e) => e.stopPropagation()} draggable={false} />
      </AnimatePresence>
      <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Previous photograph" onClick={() => step(-1)} disabled={!many}><ChevronLeft /></button>
        <p>{item.title}<small>{index + 1} / {items.length}{item.credit ? ` · ${item.credit}` : ''}</small></p>
        <button aria-label="Next photograph" onClick={() => step(1)} disabled={!many}><ChevronRight /></button>
      </div>
    </motion.div>,
    document.body,
  );
}
