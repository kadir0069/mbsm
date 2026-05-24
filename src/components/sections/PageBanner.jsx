import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PageBanner({ title, subtitle, crumb }) {
  return (
    <section className="page-banner">
      <div className="container">
        <motion.nav
          className="breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb || title}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
