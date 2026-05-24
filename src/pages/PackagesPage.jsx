import PageBanner from '../components/sections/PageBanner';
import Packages from '../components/sections/Packages';

export default function PackagesPage() {
  return (
    <>
      <PageBanner
        title="Internet Packages"
        subtitle="Transparent fiber plans with gaming cache and 24/7 local support."
        crumb="Packages"
      />
      <Packages />
    </>
  );
}
