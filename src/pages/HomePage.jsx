import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Services from '../components/sections/Services';
import Packages from '../components/sections/Packages';
import Coverage from '../components/sections/Coverage';
import WhyChoose from '../components/sections/WhyChoose';
import Partners from '../components/sections/Partners';
import Testimonials from '../components/sections/Testimonials';
import CtaBand from '../components/sections/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services compact />
      <Packages limit={3} />
      <Coverage />
      <WhyChoose />
      <Partners />
      <Testimonials />
      <CtaBand />
    </>
  );
}
