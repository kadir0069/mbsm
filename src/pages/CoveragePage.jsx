import PageBanner from '../components/sections/PageBanner';
import Coverage from '../components/sections/Coverage';

export default function CoveragePage() {
  return (
    <>
      <PageBanner
        title="Coverage Area"
        subtitle="See where MBSM fiber is available across Khulna."
        crumb="Coverage"
      />
      <Coverage />
    </>
  );
}
