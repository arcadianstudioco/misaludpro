import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ScreenshotCarousel from './components/ScreenshotCarousel';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0D0B] text-[#FFFFFF]">
      <Header />
      <Hero />
      <Features />
      <ScreenshotCarousel />
      <Testimonials />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default App;
