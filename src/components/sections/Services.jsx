import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { services } from '../../data/content';
import { Reveal, stagger, staggerItem } from '../ui/Reveal';
import Icon from '../ui/Icons';

export default function Services({ compact = false }) {
  const list = compact ? services.slice(0, 3) : services;

  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal className="section__head">
          <span className="pill pill--dark">What we offer</span>
          <h2>Our Solutions</h2>
          <p>Reliable connectivity and security for homes, shops, and enterprises.</p>
        </Reveal>

        <motion.div
          className="grid grid--3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {list.map((item) => (
            <motion.article key={item.title} className="card" variants={staggerItem}>
              <div className="card__icon">
                <Icon name={item.icon} size={28} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </motion.div>

        {compact && (
          <Reveal className="section__cta">
            <Link to="/services" className="link-arrow">
              Explore all services →
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
