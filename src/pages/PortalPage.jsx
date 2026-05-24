import { Link } from 'react-router-dom';
import PageBanner from '../components/sections/PageBanner';
import { Reveal } from '../components/ui/Reveal';

export default function PortalPage({
  title,
  subtitle,
  crumb,
  fields,
  submitLabel,
  accent = 'primary',
}) {
  return (
    <>
      <PageBanner title={title} subtitle={subtitle} crumb={crumb} />
      <section className="section">
        <div className="container portal">
          <Reveal>
            <form
              className="portal__form"
              onSubmit={(e) => e.preventDefault()}
            >
              {fields.map((f) => (
                <label key={f.id}>
                  {f.label}
                  <input
                    id={f.id}
                    type={f.type || 'text'}
                    placeholder={f.placeholder}
                    min={f.min}
                    step={f.step}
                  />
                </label>
              ))}
              <button
                type="submit"
                className={`btn btn--${accent} btn--block`}
              >
                {submitLabel}
              </button>
            </form>
            <p className="portal__help">
              Need help? <Link to="/contact">Contact support</Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
