import { motion } from 'framer-motion';
import { whyChooseItems } from '../../data/content';
import { Reveal, stagger, staggerItem } from '../ui/Reveal';
import Icon from '../ui/Icons';

export default function WhyChoose() {
  return (
    <section className="section section--alt">
      <div className="container">
        <Reveal className="section__head">
          <span className="pill pill--dark">Why MBSM</span>
          <h2>Why Choose Us</h2>
          <p>Local fiber expertise, redundant upstream, and support that answers.</p>
        </Reveal>

        <motion.div
          className="grid grid--3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {whyChooseItems.map((item) => (
            <motion.div key={item.title} className="feature" variants={staggerItem}>
              <div className="feature__icon">
                <Icon name={item.icon} size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
