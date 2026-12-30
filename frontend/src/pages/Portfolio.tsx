
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

import CallToAction from '../components/CallToAction';
import ImageLightbox from '../components/ImageLightbox';
import { Reveal } from '../components/Reveal';

import { categories, gallery } from '../data/gallery';

export default function Portfolio() {
  const [filter, setFilter] =
    useState<(typeof categories)[number]>('All');

  const [open, setOpen] = useState<number | null>(null);

  const items =
    filter === 'All'
      ? gallery
      : gallery.filter((g) =>
          g.categories.includes(filter)
        );

  return (
    <main id="main" tabIndex={-1}>

      {/* PAGE HEADER */}

      <section className="page-head">
        <Reveal>
          <p className="eyebrow">Portfolio</p>
          <h1>
            The art of <em>presence.</em>
          </h1>
        </Reveal>
      </section>

      {/* CATEGORY FILTERS */}

      <div
        className="filters"
        role="group"
        aria-label="Filter photographs by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setOpen(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* PORTFOLIO GALLERY */}

      <section
        className="section tight"
        aria-live="polite"
      >
        {items.length === 0 ? (
          <p className="empty">
            New {filter.toLowerCase()} photographs are on the way.
          </p>
        ) : (
          <motion.ul
            key={filter}
            className={`masonry n${Math.min(items.length, 3)}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {items.map((g, i) => (
              <li key={g.photo.src}>
                <button
                  onClick={() => setOpen(i)}
                  aria-label={`View ${g.title} full screen`}
                >
                  <img
                    src={g.photo.src}
                    srcSet={g.photo.srcSet}
                    sizes="(max-width: 700px) 100vw, 45vw"
                    alt={g.photo.alt}
                    width={g.photo.width}
                    height={g.photo.height}
                    loading={i < 2 ? 'eager' : 'lazy'}
                  />

                  <span>
                    <b>{g.title}</b>
                    <small>
                      {g.categories.join(' · ')}
                    </small>
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </section>

      {/* IMAGE LIGHTBOX */}

      <AnimatePresence>
        {open !== null && (
          <ImageLightbox
            items={items}
            index={open}
            onIndex={setOpen}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>

      <CallToAction />

    </main>
  );
}
