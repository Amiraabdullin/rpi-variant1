import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ContactModal from './components/ContactModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import BlogPage from './pages/BlogPage';
import ContactsPage from './pages/ContactsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="app-layout">
      <Header onOpenContact={() => setIsContactOpen(true)} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/contacts"
            element={<ContactsPage onOpenContact={() => setIsContactOpen(true)} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
