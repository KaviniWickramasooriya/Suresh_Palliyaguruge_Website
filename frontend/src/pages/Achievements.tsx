import CallToAction from '../components/CallToAction';
import { Figure, Reveal } from '../components/Reveal';
import { achievements, extra } from '../data/achievements';
import { photos } from '../data/gallery';
import crystalAwards from '../assets/images/achievements/crystal-awards-2026.jpeg';

const pageants = Object.values(
  import.meta.glob(
    '../assets/images/pageants/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',
    { eager: true, query: '?url', import: 'default' }
  ) as Record<string, string>
);

export default function Achievements() {
  return (
    <main id="main" tabIndex={-1}>

      <section className="awards-head">
        <Reveal>
          <p className="eyebrow">Honours</p>
          <h1>
            Recognition & <em>achievements.</em>
          </h1>
          <p className="lead">
            Celebrating milestones, recognition and excellence
            throughout the journey of Suresh Palliyaguruge.
          </p>
        </Reveal>

        <figure>
          <Figure
            photo={photos.sash}
            eager
            position="50% 35%"
            sizes="(max-width: 800px) 100vw, 40vw"
          />
          <figcaption>In winner’s sashes</figcaption>
        </figure>
      </section>

      {/* CRYSTAL AWARDS 2026 */}

      <section className="section crystal-awards-page">

        <Reveal>
          <p className="eyebrow">Special Recognition · 2026</p>
          <h2>
            Crystal <em>Awards 2026.</em>
          </h2>
          <p className="lead">
            A proud milestone celebrating excellence,
            dedication and contribution.
          </p>
        </Reveal>

        <Reveal className="crystal-awards-card">
          <div className="crystal-awards-image">
            <img
              src={crystalAwards}
              alt="Suresh Palliyaguruge holding two Crystal Awards 2026 trophies"
              loading="lazy"
            />
          </div>

          <div className="crystal-awards-info">
            <span className="award-year">2026 · CRYSTAL AWARDS</span>

            <h3>Two Awards of Excellence</h3>

            <div className="crystal-award-item">
              <span>01</span>
              <div>
                <h4>Uprising Traditional Act of the Year</h4>
                <p>
                  Award of Excellence · 2026
                </p>
              </div>
            </div>

            <div className="crystal-award-item">
              <span>02</span>
              <div>
                <h4>LEAGO Model Academy</h4>
                <p>
                  Award of Excellence · By Suresh Palliyaguruge
                </p>
              </div>
            </div>

            <p className="muted">
              In recognition of outstanding contribution
              and dedication.
            </p>
          </div>
        </Reveal>

      </section>

      {/* PREVIOUS ACHIEVEMENTS */}

      <section className="section">

        {achievements.map((a) => (
          <div className="year" key={a.year}>
            <Reveal>
              <h2>{a.year}</h2>
            </Reveal>

            <ul>
              {a.items.map(([rank, event], i) => (
                <li key={rank + event}>
                  <Reveal delay={i * 0.08}>
                    <h3>{rank}</h3>
                    <p>{event}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <Reveal className="popular">
          <p className="eyebrow">Additional recognition</p>
          <h3>{extra.title}</h3>
          <p>{extra.event}</p>
        </Reveal>

      </section>

      {/* PAGEANT GALLERY */}

      {pageants.length > 0 && (
        <section className="section pageants">
          {pageants.map((src) => (
            <img
              key={src}
              src={src}
              alt="Suresh Palliyaguruge at a pageant"
              loading="lazy"
            />
          ))}
        </section>
      )}

      <CallToAction />

    </main>
  );
}
