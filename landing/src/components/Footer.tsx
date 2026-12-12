import { Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-[#0A0D0B] via-[#0A0D0B]/95 to-[#0A0D0B] border-t border-[#74D834]/20 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/icon.png" 
                alt="Mi Salud Pro" 
                className="w-10 h-10 rounded-lg"
              />
              <span className="font-bold text-white text-lg">Mi Salud Pro</span>
            </div>
            <p className="text-sm text-[#A8AFA8] leading-relaxed">
              Tu transformación, bajo control. La app integral para tu salud y bienestar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Producto</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#features" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Características
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Empresa</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Acerca de
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Términos
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#74D834]/10 my-12" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Copyright */}
          <div className="text-center sm:text-left text-sm text-[#A8AFA8]">
            <p>&copy; {currentYear} Mi Salud Pro. Todos los derechos reservados. | Contacto: info@misaludpro.com</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
              title="Twitter/X"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
              title="TikTok"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.68v13.67a2.4 2.4 0 1 1-4.8-2.4A2.4 2.4 0 0 1 8.95 13h3.61V9.41a6.47 6.47 0 0 0-9.86 1.326A6.48 6.48 0 0 0 5.07 19.9M23 0v5.5A5.5 5.5 0 0 1 17.5 11h-5.5v4.75a4 4 0 1 1-8-4V0Z" />
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:info@misaludpro.com"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
              title="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
