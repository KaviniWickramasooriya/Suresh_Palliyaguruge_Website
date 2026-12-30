import Button from '../components/Button';
import CallToAction from '../components/CallToAction';
import SocialLinks from '../components/SocialLinks';
import { Figure, Reveal } from '../components/Reveal';
import { photos } from '../data/gallery';
import { socials, videos } from '../data/site';

export default function Media() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="page-head"><Reveal><p className="eyebrow">Media</p><h1>Beyond the <em>spotlight.</em></h1></Reveal></section>

      <section className="section tight channel">
        <Figure photo={photos.redStudio} eager position="30% 50%" />
        <Reveal className="channel-card">
          <p className="eyebrow">YouTube channel</p>
          <h2>Join With Suresh Palliyaguruge</h2>
          <Button to={socials.youtube}>Watch on YouTube</Button>
        </Reveal>
      </section>

      {videos.length > 0 && (
        <section className="section videos">
          {videos.map((v) => (
            <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">
              <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" /><h3>{v.title}</h3>
            </a>
          ))}
        </section>
      )}

      <section className="section light">
        <h2 className="section-label">On television</h2>
        <ul className="tv">
          {[['Chat & Tune', 'Monara TV'], ['Art Beat', 'Charana TV'], ['Further appearances', 'Monara TV']].map(([s, n]) => (
            <li key={s}><Reveal><h3>{s}</h3><p>{n}</p></Reveal></li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="follow"><p className="eyebrow">Follow</p><SocialLinks labels /></div>
      </section>
      <CallToAction />
    </main>
  );
}
