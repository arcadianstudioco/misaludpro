import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Gallery from '../components/landing/Gallery';
import SocialProof from '../components/landing/SocialProof';
import CTA from '../components/landing/CTA';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0A0D0B] text-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0D0B]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-black text-[#74D834]">Mi Salud Pro</div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="hover:text-[#74D834] transition-colors">
              Características
            </a>
            <a href="#gallery" className="hover:text-[#74D834] transition-colors">
              Galería
            </a>
            <a href="#testimonials" className="hover:text-[#74D834] transition-colors">
              Testimonios
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <section id="features">
          <Features />
        </section>
        <section id="gallery">
          <Gallery />
        </section>
        <section id="testimonials">
          <SocialProof />
        </section>
        <CTA />
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-6 text-gray-400">
          <div>
            <p className="text-lg font-semibold text-white mb-2">Mi Salud Pro</p>
            <p className="text-sm">
              Tu compañero de salud y fitness todo en uno
            </p>
          </div>

          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Privacidad
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Términos
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contacto
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Blog
            </a>
          </div>

          <div className="text-xs pt-6 border-t border-white/10">
            <p>© 2024 Mi Salud Pro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
