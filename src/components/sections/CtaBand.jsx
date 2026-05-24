import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Reveal } from '../ui/Reveal';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal>
          <motion.div
            className="cta-band__inner"
            whileInView={{ scale: [0.98, 1] }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2>Ready for faster, more reliable internet?</h2>
            <p>Join thousands of customers across Khulna on the MBSM fiber network.</p>
            <div className="cta-band__actions">
              <Link to="/packages" className="btn btn--primary btn--lg">
                View Packages
              </Link>
              <Link to="/contact" className="btn btn--ghost btn--lg">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
