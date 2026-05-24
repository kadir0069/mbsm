import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { images } from '../../data/content';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(6, 18, 38, 0.88), rgba(14, 60, 120, 0.55)), url(${images.heroBg})`,
      }}
    >
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />

      <div className="container hero__grid">
        <div className="hero__content">
          <motion.span
            className="pill"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            Fiber Internet · Khulna
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
          >
            Best Internet
            <span className="gradient-text"> Service Provider</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease }}
          >
            Blazing-fast fiber, 24/7 local support, and plans built for streaming,
            gaming, and business on the MBSM network.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
          >
            <Link to="/packages" className="btn btn--primary btn--lg">
              Get Started
            </Link>
            <Link to="/pay-bill" className="btn btn--ghost btn--lg">
              Pay Bill
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__card"
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
        >
          <p className="hero__card-label">Live network status</p>
          <h3>All systems operational</h3>
          <ul>
            <li>Latency &lt; 15ms in Khulna</li>
            <li>99.9% uptime this month</li>
            <li>New installs in 24–48 hrs</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
