import { motion } from 'framer-motion';
import { stats } from '../../data/content';
import { stagger, staggerItem } from '../ui/Reveal';

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <motion.div
          className="stats__grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} className="stats__item" variants={staggerItem}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
