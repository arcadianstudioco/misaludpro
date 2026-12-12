import { Github, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0D0B]/95 border-t border-[#74D834]/10 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#74D834] flex items-center justify-center">
                <span className="text-[#0A0D0B] font-bold text-sm">MSP</span>
              </div>
              <span className="font-bold text-white">Mi Salud Pro</span>
            </div>
            <p className="text-sm text-[#A8AFA8] leading-relaxed">
              Tu transformación, bajo control. La app integral para tu salud y bienestar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Producto</h4>
            <ul className="space-y-3 text-sm text-[#A8AFA8]">
              <li>
                <a href="#features" className="hover:text-[#74D834] transition-colors">
                  Características
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#74D834] transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#74D834] transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#74D834] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm text-[#A8AFA8]">
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Acerca de
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Carrera
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-[#A8AFA8]">
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Términos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#74D834] transition-colors">
                  Licencia
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#74D834]/10 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Copyright */}
          <div className="text-center sm:text-left text-sm text-[#A8AFA8]">
            <p>&copy; {currentYear} Mi Salud Pro. Todos los derechos reservados.</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 rounded-lg bg-[#74D834]/10 text-[#74D834] hover:bg-[#74D834]/20 transition-colors"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg bg-[#74D834]/10 text-[#74D834] hover:bg-[#74D834]/20 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg bg-[#74D834]/10 text-[#74D834] hover:bg-[#74D834]/20 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:info@misaludpro.com"
              className="p-2 rounded-lg bg-[#74D834]/10 text-[#74D834] hover:bg-[#74D834]/20 transition-colors"
            >
              <Mail size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg bg-[#74D834]/10 text-[#74D834] hover:bg-[#74D834]/20 transition-colors"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
