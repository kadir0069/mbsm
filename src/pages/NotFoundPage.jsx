import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1>404</h1>
        <p>Page not found.</p>
        <Link to="/" className="btn btn--primary">
          Back to Home
        </Link>
      </motion.div>
    </section>
  );
}
