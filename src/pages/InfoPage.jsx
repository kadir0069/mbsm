import { Link } from 'react-router-dom';
import PageBanner from '../components/sections/PageBanner';
import { Reveal } from '../components/ui/Reveal';

export default function InfoPage({ title, description }) {
  return (
    <>
      <PageBanner title={title} subtitle={description} crumb={title} />
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="info-card">
              <p>{description}</p>
              <p className="muted">
                Available for active MBSM subscribers. Request access or setup help below.
              </p>
              <Link to="/contact" className="btn btn--primary">
                Request Access
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
