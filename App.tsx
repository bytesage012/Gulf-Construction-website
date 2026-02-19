import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

// Import Pages
import HomePage from './components/Pages/HomePage';
import VideosPage from './components/Pages/VideosPage';
import ContactPage from './components/Pages/ContactPage';
import TechTalksPage from './components/Pages/TechTalksPage';
import NewsletterPage from './components/Pages/NewsletterPage';
import DigitalSubscriptionPage from './components/Pages/DigitalSubscriptionPage';
import PdfArchivePage from './components/Pages/PdfArchivePage';
import DigitalArchivePage from './components/Pages/DigitalArchivePage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Navigate to="/Index" replace />} />
          <Route path="/Index" element={<HomePage />} />
          <Route path="/VideoSection" element={<VideosPage />} />
          <Route path="/SectionEssentials/Tech Talks" element={<TechTalksPage />} />
          <Route path="/Contact" element={<ContactPage />} />
          <Route path="/Newslettersubscription" element={<NewsletterPage />} />
          <Route path="/Digitalsubscription" element={<DigitalSubscriptionPage />} />
          <Route path="/Archives" element={<PdfArchivePage />} />
          <Route path="/DigitalArchives" element={<DigitalArchivePage />} />
          {/* Catch-all route for 404s or undefined paths */}
          <Route path="*" element={<Navigate to="/Index" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;