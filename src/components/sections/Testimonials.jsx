import { motion } from 'framer-motion';
import { testimonials, faqs } from '../../data/content';
import { Reveal, stagger, staggerItem } from '../ui/Reveal';

export default function Testimonials({ showFaq = false }) {
  return (
    <section className="section section--alt">
      <div className="container">
        <Reveal className="section__head">
          <span className="pill pill--dark">Testimonials</span>
          <h2>What Our Customers Say</h2>
        </Reveal>

        <motion.div
          className="grid grid--2"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {testimonials.map((t) => (
            <motion.blockquote key={t.name} className="quote" variants={staggerItem}>
              <p>“{t.quote}”</p>
              <footer>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

        {showFaq && (
          <>
            <Reveal className="section__head" delay={0.1}>
              <h2 className="mt-xl">FAQ</h2>
            </Reveal>
            <div className="faq">
              {faqs.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.08}>
                  <details className="faq__item">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
