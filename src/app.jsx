import { useEffect, useState } from 'react';
import Footer from './COMPONENTS/footer';
import Navbar from './COMPONENTS/navbar';
import CareersPage from './PAGES/CAREERS/careers_page';
import EventsPage from './PAGES/EVENTS/events_page';
import HomePage from './PAGES/HOME/home_page';
import OurJourneyPage from './PAGES/OUR_JOURNEY/our_journey_page';
import ProductsPage from './PAGES/PRODUCTS/products_page';

const VALID_PAGES = new Set([
  'home',
  'our-journey',
  'products',
  'events',
  'careers',
]);

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'our-journey';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page) => {
    const target = VALID_PAGES.has(page) ? page : 'our-journey';
    window.location.hash = target;
    setActivePage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} />;
      case 'events':
        return <EventsPage onNavigate={handleNavigate} />;
      case 'careers':
        return <CareersPage />;
      default:
        return <OurJourneyPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}
