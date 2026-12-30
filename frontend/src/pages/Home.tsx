import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';

import { Link } from 'react-router-dom';

import Button from '../components/Button';
import CallToAction from '../components/CallToAction';
import Placeholder from '../components/Placeholder';
import SectionHeading from '../components/SectionHeading';
import { Figure, Reveal } from '../components/Reveal';
import crystalAwards from '../assets/images/achievements/crystal-awards-2026.jpeg';

import { cutout, photos } from '../data/gallery';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.9,
    delay,
    ease: [0.2, 0.7, 0.2, 1] as const
  }
});

function Hero() {
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 800], [0, 50]);

  return (
    <section className="hero">

      <span className="hero-ghost" aria-hidden="true">
        SP
      </span>

      {/* Hero Title */}
      <div className="hero-title">

        <motion.p className="eyebrow" {...rise(0.1)}>
          Official Portfolio · Sri Lanka
        </motion.p>

        <h1>
          {['Suresh', 'Palliyaguruge'].map((w, i) => (
            <span className="mask" key={w}>
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.2 + i * 0.14,
                  ease: [0.2, 0.8, 0.2, 1]
                }}
              >
                {w}
              </motion.span>
              {' '}
            </span>
          ))}
        </h1>

      </div>

      {/* Hero Image */}
      <motion.div
        className="hero-photo"
        style={reduce ? undefined : { y }}
      >
        <motion.img
          src={cutout.src}
          srcSet={cutout.srcSet}
          sizes="(max-width: 899px) 100vw, 58vw"
          width={2048}
          height={2048}
          alt="Suresh Palliyaguruge in a white open-collar shirt"
          fetchPriority="high"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.15 }}
        />
      </motion.div>

      {/* Hero Information */}
      <motion.div className="hero-copy" {...rise(0.6)}>

        <p className="hero-sub">
          Model. Actor. Creative.
        </p>

        <p className="hero-line">
          “Creating Presence. Defining Style. Telling Stories.”
        </p>

        {/* NEW: 2026 Professional Highlights */}
        <div className="hero-credentials">

          <div className="hero-credential">
            <span className="credential-year">2026</span>
            <p>
              Upcoming Teledrama Actor
            </p>
          </div>

          <div className="hero-credential">
            <span className="credential-year">2026</span>
            <p>
              Sri Lanka's Youngest & Best Model Trainer
              & Choreographer
            </p>
          </div>

        </div>

        {/* Hero Buttons */}
        <div className="actions">
          <Button to="/portfolio" variant="light">
            Explore my work
          </Button>

          <Button to="/contact" variant="line">
            Let’s connect
          </Button>
        </div>

      </motion.div>

      {/* Scroll Indicator */}
      <a
        className="scroll-cue"
        href="#intro"
        onClick={(e) => {
          e.preventDefault();

          document.getElementById('intro')?.scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth'
          });
        }}
      >
        <span>Scroll</span>
        <i />
      </a>

      <span className="hero-index" aria-hidden="true">
        N° 01
      </span>

    </section>
  );
}

// Professional Roles
const roles = [
  {
    to: '/portfolio',
    title: 'Fashion & Commercial Modelling',
    photo: photos.redSuit,
    pos: '50% 20%'
  },
  {
    to: '/acting',
    title: 'Film & Television Acting',
    placeholder: 'On-set still'
  },
  {
    to: '/about',
    title: 'Fashion Design & Entrepreneurship',
    placeholder: 'LEAGO campaign'
  },
  {
    to: '/media',
    title: 'Digital Content Creation',
    placeholder: 'Behind the camera'
  },
];

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>

      {/* HERO */}
      <Hero />

      {/* INTRODUCTION */}
      <section id="intro" className="section light split">

        <Figure
          photo={photos.redSuit}
          className="tall"
          parallax
          position="50% 15%"
        />

        <div>

          <SectionHeading
            eyebrow="Introduction"
            title="Beyond the frame."
            text="A model, actor, digital creator, model trainer, choreographer and fashion designer driven by creativity, individuality and the art of storytelling."
          />

          <Button to="/about" variant="line">
            The full story
          </Button>

        </div>

      </section>

      {/* PROFESSIONAL ROLES */}
      <section className="roles">

        {roles.map((r, i) => (
          <Link to={r.to} className="role" key={r.to}>

            {r.photo ? (
              <Figure
                photo={r.photo}
                position={r.pos}
              />
            ) : (
              <Placeholder label={r.placeholder!} />
            )}

            <div>
              <span>
                {String(i + 1).padStart(2, '0')}
              </span>

              <h3>{r.title}</h3>
            </div>

          </Link>
        ))}

      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="section">

        <SectionHeading
          eyebrow="Featured Portfolio"
          title="Selected frames."
        />

        <div className="featured">

          <Figure
            photo={photos.naabhi}
            className="f1"
            parallax
            position="50% 20%"
          />

          <Figure
            photo={photos.redStudio}
            className="f2"
            position="35% 50%"
          />

          <Figure
            photo={photos.sash}
            className="f3"
            position="50% 40%"
          />

        </div>

        <div className="center">
          <Button to="/portfolio">
            View full portfolio
          </Button>
        </div>

      </section>

      {/* RECOGNITION */}
      <section className="section ruled honours-section">
        <SectionHeading
          eyebrow="Recognition"
          title="Titles & honours."
          text="A journey of achievement, creativity, leadership and excellence."
        />

        <div className="honours-feature">
          <img
            src={crystalAwards}
            alt="Suresh Palliyaguruge holding his Crystal Awards 2026 trophies"
            loading="lazy"
          />

          <div className="honours-feature-content">
            <span className="award-year">2026 · CRYSTAL AWARDS</span>
            <h3>Two Awards of Excellence</h3>

            <p>
              Recognised for outstanding contribution, creativity
              and dedication.
            </p>

            <ul className="award-details">
              <li>
                <strong>Award of Excellence</strong>
                <span>Uprising Traditional Act of the Year 2026</span>
              </li>

              <li>
                <strong>Award of Excellence</strong>
                <span>LEAGO Model Academy by Suresh Palliyaguruge</span>
              </li>
            </ul>

            <Link to="/achievements" className="btn line">
              Explore achievements
            </Link>
          </div>
        </div>

        <ul className="honours">
          {[
            ['2026', 'Upcoming Teledrama Actor', 'Expanding into Sri Lankan television.'],
            ['2026', 'Model Trainer & Choreographer', 'Recognised as one of Sri Lanka’s youngest model trainers and choreographers.'],
            ['2023', 'Winner', 'Siyane Sirikatha Avurudu Kumara'],
            ['2022', 'Winner', 'Siyane Avurudu Kumara Kumariya'],
            ['2021', 'Top 6', 'Mr. & Miss Teen Sri Lanka'],
          ].map(([year, title, event], i) => (
            <li key={`${year}-${title}`}>
              <Reveal delay={i * 0.08}>
                <b>{year}</b>
                <h3>{title}</h3>
                <p>{event}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="center">
          <Button to="/achievements" variant="line">
            All achievements
          </Button>
        </div>
      </section>

      {/* MODEL TRAINER & CHOREOGRAPHER */}
      <section className="section trainer-highlight">

        <Reveal>

          <p className="eyebrow">
            Modelling · Training · Choreography · 2026
          </p>

          <h2>
            Shaping the next generation of <em>models.</em>
          </h2>

          <p>
            Recognised as Sri Lanka's youngest and best
            model trainer and choreographer in 2026.
          </p>

        </Reveal>

      </section>

      {/* FASHION BRAND */}
      <section className="section brand-note">

        <Reveal>

          <p className="eyebrow">
            Fashion Label
          </p>

          <p>
            Suresh is also the owner and clothing designer of
            <em> Leago Smart Fashion</em>, a contemporary streetwear brand.
          </p>

        </Reveal>

      </section>

      {/* CONTACT CTA */}
      <CallToAction />

    </main>
  );
}
