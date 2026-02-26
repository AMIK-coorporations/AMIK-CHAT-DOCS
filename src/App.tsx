import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Videos } from './pages/Videos';
import { GettingStarted } from './pages/GettingStarted';
import { Messaging } from './pages/Messaging';
import { Media } from './pages/Media';
import { Calls } from './pages/Calls';
import { Contacts } from './pages/Contacts';
import { QRCode } from './pages/QRCode';
import { MiniPrograms } from './pages/MiniPrograms';
import { LocationPage } from './pages/Location';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { Security } from './pages/Security';
import { FAQ } from './pages/FAQ';
import { Troubleshooting } from './pages/Troubleshooting';
import { Contact } from './pages/Contact';
import { PagePlaceholder } from './pages/PagePlaceholder';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfServices } from './pages/TermsOfServices';
import { Sitemap } from './pages/Sitemap';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/messaging" element={<Messaging />} />
          <Route path="/media" element={<Media />} />
          <Route path="/calls" element={<Calls />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/qr-code" element={<QRCode />} />
          <Route path="/mini-programs" element={<MiniPrograms />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/security" element={<Security />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/troubleshooting" element={<Troubleshooting />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-services" element={<TermsOfServices />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="*" element={<PagePlaceholder />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
