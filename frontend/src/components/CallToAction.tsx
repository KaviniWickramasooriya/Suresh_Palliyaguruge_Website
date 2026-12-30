import Button from './Button';
import { Reveal } from './Reveal';

export default function CallToAction() {
  return (
    <section className="cta">
      <Reveal>
        <h2>Let’s create something <em>remarkable.</em></h2>
        <p>Open to creative collaborations, modelling opportunities, acting projects and brand partnerships.</p>
        <Button to="/contact" variant="light">Get in touch</Button>
      </Reveal>
    </section>
  );
}
