import { Link } from 'react-router-dom';
import { footerLinks, brandName } from '../../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <h3>{brandName}</h3>
          <p>High-speed fiber internet for Khulna — home & business.</p>
        </div>
        <div>
          <h4>Services</h4>
          {footerLinks.services.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          {footerLinks.company.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4>Legal</h4>
          {footerLinks.legal.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer__bar">
        <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
