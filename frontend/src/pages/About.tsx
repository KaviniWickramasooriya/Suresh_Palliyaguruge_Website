import CallToAction from '../components/CallToAction';
import Placeholder from '../components/Placeholder';
import { Figure, Reveal } from '../components/Reveal';
import { photos, type Photo } from '../data/gallery';

const chapters: { title: string; text: string; photo?: Photo; slot?: string; pos?: string }[] = [
  { title: 'Early Journey', text: 'Suresh attended Anura Central College in Yakkala. Based in Gampaha, he followed a passion for fashion, performance and creative expression.', slot: 'Early years' },
  { title: 'Modelling Career', text: 'His work spans fashion and commercial modelling, with pageant titles from 2021 onwards. He is also a model trainer and choreographer at Leago Model Academy, helping aspiring models find their own presence.', photo: photos.naabhi, pos: '50% 20%' },
  { title: 'Acting Career', text: 'On screen, he has performed in Sri Lankan teledramas and films, including Master Sir, Adare Geethayak, Prarthana and Suriya Sulaga.', slot: 'On-set still' },
  { title: 'Fashion & Entrepreneurship', text: 'He is the owner and clothing designer behind Leago Smart Fashion, a label built around contemporary streetwear.', slot: 'LEAGO studio' },
  { title: 'Digital Media & Content Creation', text: 'Through his YouTube channel, Join With Suresh Palliyaguruge, and his social platforms, he shares his work and creative life directly with his audience.', photo: photos.newsprint, pos: '40% 30%' },
];

export default function About() {
  return (
    <main id="main" tabIndex={-1} className="light-page">
      <section className="about-hero">
        <Reveal><p className="eyebrow">About</p><h1>The person behind the <em>presence.</em></h1></Reveal>
        <Figure photo={photos.redSuit} className="tall" eager position="50% 15%" />
        <Reveal className="about-intro">
          <p className="dropcap">Suresh Palliyaguruge is a Sri Lankan model, actor, digital creator and fashion designer based in Gampaha, Sri Lanka.</p>
          <p>With a passion for fashion, performance and creative expression, he has developed his career across modelling, television, cinema, fashion design and digital media.</p>
        </Reveal>
      </section>
      <ol className="timeline">
        {chapters.map((c, i) => (
          <li key={c.title}>
            <Reveal className="chapter-text"><span>{String(i + 1).padStart(2, '0')}</span><h2>{c.title}</h2><p>{c.text}</p></Reveal>
            {c.photo ? <Figure photo={c.photo} position={c.pos} className="chapter-img" /> : <Placeholder label={c.slot!} className="chapter-img" />}
          </li>
        ))}
      </ol>
      <CallToAction />
    </main>
  );
}
