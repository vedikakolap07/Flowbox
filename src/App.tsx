import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import EverythingSection from './components/EverythingSection';
import ContentGrid from './components/ContentGrid';
import ResultsSection from './components/ResultsSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import FeaturesImageOverlay from './components/FeaturesImageOverlay';



function App() {
  return (
    <div className="min-h-screen bg-custom-bg">
      <Header />
      <Hero />
      <FeaturesImageOverlay/>
      <Features />
      <EverythingSection />
      <ContentGrid />
      <ResultsSection />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App; 