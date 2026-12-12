import { Github, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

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
                <a href="#gallery" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Galería
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  FAQ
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
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Carrera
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
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8AFA8] hover:text-[#74D834] transition-colors duration-300">
                  Licencia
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
            <p>&copy; {currentYear} Mi Salud Pro. Todos los derechos reservados.</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:info@misaludpro.com"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
            >
              <Mail size={20} />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 transition-all duration-300 backdrop-blur-sm border border-[#74D834]/20"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
