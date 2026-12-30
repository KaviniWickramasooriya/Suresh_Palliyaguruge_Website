import CallToAction from '../components/CallToAction';
import ActingStill, { find } from '../components/ActingStill';
import { Reveal } from '../components/Reveal';
import { announced, films, musicVideos, teledramas, type Project } from '../data/projects';

function Video({ p }: { p: Project }) {
  if (!p.videoId) return null;
  return <iframe className="video" src={`https://www.youtube-nocookie.com/embed/${p.videoId}`} title={p.title} loading="lazy" allowFullScreen />;
}
const slug = (title: string) => title.toLowerCase().replaceAll(' ', '-');
const Character = ({ p }: { p: Project }) => p.character
  ? <p className="character">as <b>{p.character}</b>{p.si && <span lang="si"> {p.si}</span>}</p> : null;

export default function Acting() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="screen-head">
        <span className="timecode" aria-hidden="true">Scene 01 · Take 01</span>
        <Reveal><p className="eyebrow">Filmography</p><h1>On screen.<br /><em>In character.</em></h1></Reveal>
      </section>

      <section className="section">
        <h2 className="section-label">Teledramas</h2>
        <ol className="dramas">
          {teledramas.map((p, i) => (
            <li key={p.title}><Reveal>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <div><p className="network">{p.network}</p><Character p={p} /></div>
              {find(slug(p.title)) && <img className="drama-still" src={find(slug(p.title))} alt={`${p.title} still`} loading="lazy" />}
              <Video p={p} />
            </Reveal></li>
          ))}
        </ol>
      </section>

      <ActingStill name="featured" label="Drama or film still" className="widescreen" />

      <section className="section light">
        <h2 className="section-label">Films</h2>
        <ul className="films">
          {films.map((p, i) => (
            <li key={p.title}><Reveal delay={(i % 2) * 0.1}>
              <ActingStill name={p.title.toLowerCase().replaceAll(' ', '-')} label={`${p.title} still`} />
              <h3>{p.title}</h3><Character p={p} />{p.note && <p>{p.note}</p>}
              <Video p={p} />
            </Reveal></li>
          ))}
        </ul>
      </section>

      <section className="section split">
        <div>
          <h2 className="section-label">Music video</h2>
          {musicVideos.map((p) => <Reveal key={p.title}><h3 className="big">{p.title}</h3><p lang="si" className="si">{p.si}</p><p>{p.note}</p>{find(slug(p.title)) && <img className="drama-still" src={find(slug(p.title))} alt={`${p.title} still`} loading="lazy" />}<Video p={p} /></Reveal>)}
        </div>
        <div>
          <h2 className="section-label">Previously announced</h2>
          <ul className="announced">{announced.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="muted">Based on teasers and updates Suresh has shared. These are not confirmed releases.</p>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}
