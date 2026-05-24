import { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../ui/Reveal';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="section">
      <div className="container contact">
        <Reveal className="contact__info">
          <h2>Get in touch</h2>
          <p>Our Khulna team replies fast—sales, billing, and technical support.</p>
          <ul>
            <li>📞 +880 1234-567890</li>
            <li>✉️ support@mbsm.com</li>
            <li>📍 Khulna, Bangladesh</li>
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.form
            className="contact__form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            initial={false}
          >
            <label>
              Full name
              <input required placeholder="Your name" />
            </label>
            <label>
              Phone
              <input type="tel" required placeholder="+880..." />
            </label>
            <label>
              Email
              <input type="email" placeholder="you@email.com" />
            </label>
            <label>
              Message
              <textarea rows={4} required placeholder="How can we help?" />
            </label>
            <motion.button
              type="submit"
              className="btn btn--primary btn--block"
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
            {sent && (
              <motion.p
                className="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Thanks! We will contact you shortly.
              </motion.p>
            )}
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
