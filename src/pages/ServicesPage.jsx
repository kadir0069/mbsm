import PageBanner from '../components/sections/PageBanner';
import Services from '../components/sections/Services';

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Enterprise-grade connectivity and security for homes and businesses."
        crumb="Services"
      />
      <Services />
    </>
  );
}
