
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import ScrollToTop from './components/ScrollToTop';
import PageLayout from './components/PageLayout';
import EnquiryCartProvider from './components/EnquiryCart';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const CatalogPage = lazy(() => import('./components/Catalog'));
const Career = lazy(() => import('./pages/Career'));
const Contact = lazy(() => import('./pages/Contact'));
const UpdatesPage = lazy(() => import('./pages/UpdatesPage'));
const BecomeADealerPage = lazy(() => import('./pages/BecomeADealer'));
const PartnerWithUsPage = lazy(() => import('./pages/PartnerWithUs'));
const ScheduleConsultation = lazy(() => import('./pages/ScheduleConsultation'));

const App: React.FC = () => {
  return (
    <EnquiryCartProvider>
    <Router>
      <div className="min-h-screen selection:bg-teal-100 selection:text-teal-600">
        <Navbar />
        
        <ScrollToTop />
        
        <main>
          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <PageLayout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/career" element={<Career />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/updates" element={<UpdatesPage />} />
                  <Route path="/become-a-dealer" element={<BecomeADealerPage />} />
                  <Route path="/partner-with-us" element={<PartnerWithUsPage />} />
                  <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
                  <Route path="*" element={<Home />} /> {/* 404 fallback */}
                </Routes>
              </PageLayout>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />

        {/* Global Styles */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
          @keyframes height {
            0%, 100% { height: 30%; }
            50% { height: 80%; }
          }
          .animate-height {
            animation: height 1s ease-in-out infinite;
          }
          @keyframes badge {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .animate-badge {
            animation: badge 2s ease-in-out infinite;
          }
          .glass-nav {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          }
          html {
            scroll-behavior: smooth;
          }
        `}</style>
      </div>
    </Router>
    </EnquiryCartProvider>
  );
};

export default App;
