import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { images } from '../../data/content';
import { Reveal } from '../ui/Reveal';

export default function Coverage() {
  return (
    <section className="section" id="coverage">
      <div className="container">
        <Reveal>
          <motion.div
            className="coverage"
            style={{
              backgroundImage: `linear-gradient(120deg, rgba(6, 18, 38, 0.82), rgba(6, 18, 38, 0.5)), url(${images.coverageBg})`,
            }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.4 }}
          >
            <h2>Ready to start? Locate our coverage area</h2>
            <p>
              MBSM is spread across Khulna city. Check availability in your area
              before you order.
            </p>
            <Link to="/contact" className="btn btn--primary btn--lg">
              Check Coverage
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
