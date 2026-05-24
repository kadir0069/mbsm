import { motion } from 'framer-motion';
import { providerLogos } from '../../data/content';
import { Reveal } from '../ui/Reveal';

export default function Partners() {
  const logos = [...providerLogos, ...providerLogos];

  return (
    <section className="section partners">
      <div className="container">
        <Reveal className="section__head section__head--row">
          <div>
            <span className="pill pill--dark">Partners</span>
            <h2>Our Partners</h2>
          </div>
        </Reveal>
        <div className="partners__track-wrap">
          <motion.div
            className="partners__track"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            {logos.map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
