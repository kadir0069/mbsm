import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { packages } from '../../data/content';
import { Reveal, stagger, staggerItem } from '../ui/Reveal';

export default function Packages({ limit }) {
  const list = limit ? packages.slice(0, limit) : packages;

  return (
    <section className="section section--alt" id="packages">
      <div className="container">
        <Reveal className="section__head">
          <span className="pill pill--dark">Pricing</span>
          <h2>Our Most Favorite Packages</h2>
          <p>Choose the best plan for your home or business.</p>
        </Reveal>

        <motion.div
          className="grid grid--3 packages-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {list.map((pkg, index) => (
            <motion.article
              key={`pkg-${index}`}
              className={`package ${pkg.popular ? 'package--popular' : ''}`}
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              {pkg.popular && <span className="package__badge">Most Popular</span>}
              <div className="package__img">
                <img src={pkg.image} alt="Package plan" loading="lazy" />
              </div>
              <ul>
                {pkg.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn--primary btn--block">
                {pkg.cta}
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {limit && (
          <Reveal className="section__cta">
            <Link to="/packages" className="link-arrow">
              View all packages →
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
