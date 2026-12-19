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
import { SeoLandingPage } from './pages/SeoLandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SEO_PAGES } from './data/seoPages';

const INTRO_STORAGE_KEY = 'dt_intro_seen_v2';

const ROUTE_META: Record<
  string,
  { title: string; description: string; canonical: string }
> = {
  '/': {
    title: 'Desert Tourism LLC | UAE Adventures & Desert Safaris',
    description:
      'Desert Tourism LLC is a Sharjah-based UAE travel partner offering desert safaris, dune bashing, Dubai & Abu Dhabi city tours, flights, hotels, visas, and transfers.',
    canonical: 'https://desertshj.com/',
  },
  '/about': {
    title: 'About Us | Desert Tourism LLC — 17+ Years in UAE Travel',
    description:
      'Learn about Desert Tourism LLC in Rolla, Sharjah — 17+ years of UAE tourism experience, well-maintained 4x4 vehicles, and dedicated travel support.',
    canonical: 'https://desertshj.com/about/',
  },
  '/experiences': {
    title: 'UAE Experiences | Desert Safari, City Tours & Cruises — Desert Tourism LLC',
    description:
      'Explore Desert Safaris, Dune Bashing, Dubai City Tours, Abu Dhabi Tours, Dhow Cruises, Desert Camps, and Camel Rides across the UAE.',
    canonical: 'https://desertshj.com/experiences/',
  },
  '/services': {
    title: 'Travel Services | Flights, Hotels, Visas & Packages — Desert Tourism LLC',
    description:
      'Complete UAE travel services: flight tickets, hotel bookings, visa services, holiday packages, travel insurance, airport transfers, and private & group tours.',
    canonical: 'https://desertshj.com/services/',
  },
  '/contact': {
    title: 'Contact Us | Plan Your UAE Trip — Desert Tourism LLC',
    description:
      'Contact Desert Tourism LLC in Sharjah via WhatsApp (+971 50 266 9717), phone (+971 6 563 6456), or email (info@desertshj.com) to plan your UAE journey.',
    canonical: 'https://desertshj.com/contact/',
  },
  '/desert-safari-dubai': {
    title: SEO_PAGES['/desert-safari-dubai'].title,
    description: SEO_PAGES['/desert-safari-dubai'].description,
    canonical: 'https://desertshj.com/desert-safari-dubai/',
  },
  '/holiday-tours-uae': {
    title: SEO_PAGES['/holiday-tours-uae'].title,
    description: SEO_PAGES['/holiday-tours-uae'].description,
    canonical: 'https://desertshj.com/holiday-tours-uae/',
  },
  '/uae-visit-visa': {
    title: SEO_PAGES['/uae-visit-visa'].title,
    description: SEO_PAGES['/uae-visit-visa'].description,
    canonical: 'https://desertshj.com/uae-visit-visa/',
  },
  '/uae-tour-packages': {
    title: SEO_PAGES['/uae-tour-packages'].title,
    description: SEO_PAGES['/uae-tour-packages'].description,
    canonical: 'https://desertshj.com/uae-tour-packages/',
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
      canonical: 'https://desertshj.com/',
    };

    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', meta.canonical);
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
      return false;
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
              <Route
                path="/desert-safari-dubai"
                element={<SeoLandingPage config={SEO_PAGES['/desert-safari-dubai']} />}
              />
              <Route
                path="/desert-safari-dubai/"
                element={<SeoLandingPage config={SEO_PAGES['/desert-safari-dubai']} />}
              />
              <Route
                path="/holiday-tours-uae"
                element={<SeoLandingPage config={SEO_PAGES['/holiday-tours-uae']} />}
              />
              <Route
                path="/holiday-tours-uae/"
                element={<SeoLandingPage config={SEO_PAGES['/holiday-tours-uae']} />}
              />
              <Route
                path="/uae-visit-visa"
                element={<SeoLandingPage config={SEO_PAGES['/uae-visit-visa']} />}
              />
              <Route
                path="/uae-visit-visa/"
                element={<SeoLandingPage config={SEO_PAGES['/uae-visit-visa']} />}
              />
              <Route
                path="/uae-tour-packages"
                element={<SeoLandingPage config={SEO_PAGES['/uae-tour-packages']} />}
              />
              <Route
                path="/uae-tour-packages/"
                element={<SeoLandingPage config={SEO_PAGES['/uae-tour-packages']} />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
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
