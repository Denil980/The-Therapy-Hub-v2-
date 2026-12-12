import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { IntroSplash } from './components/IntroSplash';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPage';
import { usePrefersReducedMotion } from './hooks/useInViewOnce';

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [showIntro, setShowIntro] = useState(!reducedMotion);
  const [siteRevealed, setSiteRevealed] = useState(reducedMotion);

  const handlePhaseChange = useCallback((exiting: boolean) => {
    if (exiting) setSiteRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setSiteRevealed(true);
  }, []);

  return (
    <BrowserRouter>
      {showIntro && (
        <IntroSplash
          onPhaseChange={handlePhaseChange}
          onComplete={handleIntroComplete}
        />
      )}

      <div
        className={
          reducedMotion || !showIntro
            ? undefined
            : `transition-all duration-700 ease-out ${
                siteRevealed
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`
        }
      >
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/treatments/:treatmentId" element={<TreatmentDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </Layout>
      </div>
    </BrowserRouter>
  );
}

export default App;
