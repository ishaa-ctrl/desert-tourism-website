import { useState, useEffect, useCallback } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LogoIntro } from './components/LogoIntro';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const INTRO_STORAGE_KEY = 'dt_intro_seen_v2';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Desert Tourism LLC | UAE Adventures & Desert Safaris',
    description:
      'Desert Tourism LLC is a Sharjah-based UAE travel partner offering desert safaris, dune bashing, Dubai & Abu Dhabi city tours, flights, hotels, visas, and transfers.',
  },
  '/about': {
    title: 'About Us | Desert Tourism LLC — 17+ Years in UAE Travel',
    description:
      'Learn about Desert Tourism LLC in Rolla, Sharjah — 17+ years of UAE tourism experience, well-maintained 4x4 vehicles, and dedicated travel support.',
  },
  '/experiences': {
    title: 'UAE Experiences | Desert Safari, City Tours & Cruises — Desert Tourism LLC',
    description:
      'Explore Desert Safaris, Dune Bashing, Dubai City Tours, Abu Dhabi Tours, Dhow Cruises, Desert Camps, and Camel Rides across the UAE.',
  },
  '/services': {
    title: 'Travel Services | Flights, Hotels, Visas & Packages — Desert Tourism LLC',
    description:
      'Complete UAE travel services: flight tickets, hotel bookings, visa services, holiday packages, travel insurance, airport transfers, and private & group tours.',
  },
  '/contact': {
    title: 'Contact Us | Plan Your UAE Trip — Desert Tourism LLC',
    description:
      'Contact Desert Tourism LLC in Sharjah via WhatsApp (+971 50 266 9717), phone (+971 6 563 6456), or email (info@desertshj.com) to plan your UAE journey.',
  },
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const normalized =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;

    const meta = ROUTE_META[normalized] ?? {
      title: 'Page Not Found | Desert Tourism LLC',
      description: 'Desert Tourism LLC — UAE tours, safaris, and travel services.',
    };

    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [pathname]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  const routeKey =
    location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1)
      : location.pathname;

  return (
    <>
      <RouteEffects />
      <LogoIntro visible={showIntro} onComplete={handleIntroComplete} />
      <div className="app-shell">
        <Header />
        <main id="main-content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={routeKey}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about/" element={<AboutPage />} />
              <Route path="/experiences" element={<ExperiencesPage />} />
              <Route path="/experiences/" element={<ExperiencesPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/contact/" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
