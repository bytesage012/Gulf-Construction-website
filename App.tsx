import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ScrollToTop from './components/ScrollToTop';
import Loading from './components/Loading';
import ScrollProgress from './components/Layout/ScrollProgress';
import ScrollToTopButton from './components/Layout/ScrollToTopButton';

// Lazy Import Pages
const HomePage = lazy(() => import('./components/Pages/HomePage'));
const VideosPage = lazy(() => import('./components/Pages/VideosPage'));
const ContactPage = lazy(() => import('./components/Pages/ContactPage'));
const TechTalksPage = lazy(() => import('./components/Pages/TechTalksPage'));
const NewsletterPage = lazy(() => import('./components/Pages/NewsletterPage'));
const DigitalSubscriptionPage = lazy(() => import('./components/Pages/DigitalSubscriptionPage'));
const PdfArchivePage = lazy(() => import('./components/Pages/PdfArchivePage'));
const DigitalArchivePage = lazy(() => import('./components/Pages/DigitalArchivePage'));
const CaseStudyPage = lazy(() => import('./components/Pages/CaseStudyPage'));

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white overflow-x-hidden">
      <Analytics />
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/VideoSection" element={<VideosPage />} />
            <Route path="/SectionEssentials/Tech Talks" element={<TechTalksPage />} />
            <Route path="/Contact" element={<ContactPage />} />
            <Route path="/Newslettersubscription" element={<NewsletterPage />} />
            <Route path="/Digitalsubscription" element={<DigitalSubscriptionPage />} />
            <Route path="/Archives" element={<PdfArchivePage />} />
            <Route path="/DigitalArchives" element={<DigitalArchivePage />} />
            <Route path="/case-study" element={<CaseStudyPage />} />
            {/* Catch-all route for 404s or undefined paths */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default App;