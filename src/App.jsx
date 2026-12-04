import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileActionBar from './components/layout/MobileActionBar';
import SplashScreen from './components/animations/SplashScreen';
import SmoothScrollProvider from './components/animations/SmoothScrollProvider';
import CustomCursor from './components/animations/CustomCursor';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <SmoothScrollProvider>
          <SplashScreen />
          <CustomCursor />

          <div className="flex min-h-screen flex-col bg-[#FFF8EE] text-[#302018]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#302018] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFF8EE]"
            >
              Skip to main content
            </a>

            <Header />

            <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">
              <AppRoutes />
            </main>

            <Footer />
            <MobileActionBar />
          </div>
        </SmoothScrollProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
