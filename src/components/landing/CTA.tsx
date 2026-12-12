import { Download, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#0A0D0B] via-[#131A16] to-[#0A0D0B] py-24 md:py-32 px-6 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#74D834] rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#74D834] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        {/* Main Content */}
        <div className="space-y-8">
          <h2 className="text-6xl md:text-7xl font-black text-white leading-tight">
            ¿Listo para transformarte?
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Únete a miles de usuarios que ya están viviendo una vida más saludable
            con Mi Salud Pro. Tu transformación comienza hoy.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <button className="px-10 md:px-14 py-5 md:py-6 bg-[#74D834] text-[#0A0D0B] text-lg md:text-xl font-black rounded-xl hover:bg-[#5fc921] transition-all duration-200 flex items-center gap-3 group transform hover:scale-105 shadow-lg hover:shadow-[#74D834]/50">
            <Download className="w-6 h-6" />
            Descargar Ahora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button className="px-10 md:px-14 py-5 md:py-6 border-2 border-[#74D834] text-[#74D834] text-lg md:text-xl font-black rounded-xl hover:bg-[#74D834]/10 transition-colors duration-200">
            Ver Más Detalles
          </button>
        </div>

        {/* App Store Badges */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
          {/* App Store */}
          <a
            href="#"
            className="inline-flex items-center gap-3 px-6 py-3 bg-black border border-white/20 rounded-xl hover:border-white/40 transition-colors group"
          >
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 13.5c-.91 0-1.73.46-2.21 1.15.5.72.81 1.6.81 2.55 0 2.73-2.21 4.95-4.95 4.95-1.54 0-2.93-.7-3.86-1.81-.93 1.11-2.32 1.81-3.86 1.81-2.73 0-4.95-2.21-4.95-4.95 0-.95.31-1.83.81-2.55-.48-.69-1.3-1.15-2.21-1.15-2.09 0-3.78 1.69-3.78 3.78 0 2.09 1.69 3.78 3.78 3.78 1.58 0 2.95-.97 3.56-2.37.92 1.3 2.44 2.14 4.14 2.14 2.09 0 3.78-1.69 3.78-3.78 0-1.7-1.14-3.14-2.69-3.65.61-1.4 1.98-2.37 3.56-2.37 2.09 0 3.78-1.69 3.78-3.78 0-2.09-1.69-3.78-3.78-3.78zm0-2c2.73 0 4.95 2.21 4.95 4.95 0 2.73-2.21 4.95-4.95 4.95-2.73 0-4.95-2.21-4.95-4.95 0-2.73 2.21-4.95 4.95-4.95z" />
            </svg>
            <div className="text-left">
              <div className="text-xs text-gray-400">Descargar en</div>
              <div className="text-white font-semibold">App Store</div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Google Play */}
          <a
            href="#"
            className="inline-flex items-center gap-3 px-6 py-3 bg-black border border-white/20 rounded-xl hover:border-white/40 transition-colors group"
          >
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 13.5h8v8H3z" />
              <path d="M13 3h8v8h-8z" />
              <path d="M3 3h8v8H3z" />
              <path d="M13 13h8v8h-8z" />
            </svg>
            <div className="text-left">
              <div className="text-xs text-gray-400">Descargar en</div>
              <div className="text-white font-semibold">Google Play</div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Footer Note */}
        <div className="text-gray-400 text-sm pt-8 border-t border-white/10">
          <p>Disponible en iOS y Android. Se requiere iOS 14+ o Android 8+</p>
        </div>
      </div>
    </section>
  );
}
