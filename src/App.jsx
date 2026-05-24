import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PackagesPage from './pages/PackagesPage';
import CoveragePage from './pages/CoveragePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PortalPage from './pages/PortalPage';
import InfoPage from './pages/InfoPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="packages" element={<PackagesPage />} />
          <Route path="coverage" element={<CoveragePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route
            path="self-care"
            element={
              <PortalPage
                title="Self Care Portal"
                subtitle="Manage your account and upgrade plans."
                crumb="Self Care"
                submitLabel="Sign In"
                fields={[
                  { id: 'id', label: 'Customer ID', placeholder: 'MBSM-00000' },
                  { id: 'pw', label: 'Password', type: 'password', placeholder: '••••••••' },
                ]}
              />
            }
          />
          <Route
            path="pay-bill"
            element={
              <PortalPage
                title="Pay Your Bill"
                subtitle="Quick, secure payments for MBSM services."
                crumb="Pay Bill"
                submitLabel="Proceed to Payment"
                accent="accent"
                fields={[
                  { id: 'bill', label: 'Bill ID', placeholder: 'MBSM-10234' },
                  { id: 'amt', label: 'Amount (BDT)', type: 'number', min: 0, step: 1, placeholder: '0' },
                ]}
              />
            }
          />
          <Route
            path="ftp"
            element={
              <InfoPage
                title="FTP Services"
                description="Secure file transfer for business backups and media on the MBSM network."
              />
            }
          />
          <Route
            path="emergency-software"
            element={
              <InfoPage
                title="Emergency Software"
                description="Priority software delivery when your connection is critical."
              />
            }
          />
          <Route
            path="live-sports"
            element={
              <InfoPage
                title="Live Sports"
                description="Low-latency sports streaming optimized for live HD events."
              />
            }
          />
          <Route
            path="terms"
            element={
              <InfoPage
                title="Terms of Use"
                description="Terms governing MBSM internet and value-added services."
              />
            }
          />
          <Route
            path="privacy"
            element={
              <InfoPage
                title="Privacy Policy"
                description="How MBSM collects, uses, and protects your information."
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
