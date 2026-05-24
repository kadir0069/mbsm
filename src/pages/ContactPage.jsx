import PageBanner from '../components/sections/PageBanner';
import Contact from '../components/sections/Contact';
import Testimonials from '../components/sections/Testimonials';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Sales, billing, and technical support in one place."
        crumb="Contact"
      />
      <Contact />
      <Testimonials showFaq />
    </>
  );
}
