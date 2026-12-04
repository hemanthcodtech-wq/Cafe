import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const AboutCummins = lazy(() => import('../pages/AboutCummins'));
const Menu = lazy(() => import('../pages/Menu'));
const Breakfast = lazy(() => import('../pages/Breakfast'));
const CafeMenu = lazy(() => import('../pages/CafeMenu'));
const Bakery = lazy(() => import('../pages/Bakery'));
const CoffeeDrinks = lazy(() => import('../pages/CoffeeDrinks'));
const PizzaMenu = lazy(() => import('../pages/PizzaMenu'));
const Gallery = lazy(() => import('../pages/Gallery'));
const Contact = lazy(() => import('../pages/Contact'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('../pages/TermsConditions'));
const NotFound = lazy(() => import('../pages/NotFound'));

function RouteLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#FFF8EE] px-4 py-20">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#E8D8C4] border-t-[#C58D49]" />
        <p className="mt-3 font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
          Loading Cummins Café
        </p>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-cummins" element={<AboutCummins />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/breakfast" element={<Breakfast />} />
          <Route path="/cafe-menu" element={<CafeMenu />} />
          <Route path="/bakery" element={<Bakery />} />
          <Route path="/coffee-drinks" element={<CoffeeDrinks />} />
          <Route path="/pizza-menu" element={<PizzaMenu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsConditions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
