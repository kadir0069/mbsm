import PageBanner from '../components/sections/PageBanner';
import WhyChoose from '../components/sections/WhyChoose';
import Partners from '../components/sections/Partners';
import { Reveal } from '../components/ui/Reveal';

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About MBSM"
        subtitle="A trusted local ISP focused on speed, reliability, and human support."
        crumb="About"
      />
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="about-blurb">
              <p>
                MBSM delivers high-speed fiber internet to homes and businesses in Khulna.
                We combine multiple upstream providers, proactive monitoring, and on-the-ground
                technicians so your connection stays up when it matters most.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <WhyChoose />
      <Partners />
    </>
  );
}
