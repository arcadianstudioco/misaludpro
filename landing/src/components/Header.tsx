import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Características', href: '#features' },
    { label: 'Galería', href: '#gallery' },
    { label: 'Testimonios', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0A0D0B]/95 to-[#0A0D0B]/90 backdrop-blur-xl border-b border-[#74D834]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/icon.png" 
              alt="Mi Salud Pro" 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl"
            />
            <span className="font-bold text-white text-lg hidden sm:inline">Mi Salud Pro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-block px-6 py-2 bg-[#74D834] text-[#0A0D0B] rounded-lg font-semibold text-sm hover:bg-[#74D834]/90 transition-colors duration-200">
              Descargar App
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#74D834] p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-[#74D834]/10 pt-4 space-y-3 animate-fade-in-up">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full px-6 py-2 bg-[#74D834] text-[#0A0D0B] rounded-lg font-semibold text-sm hover:bg-[#74D834]/90 transition-colors duration-200 mt-4">
              Descargar App
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
