import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[#0A0D0B] overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-[#0A0D0B]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 py-24 md:py-32 lg:py-40">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <div className="space-y-6">
            <h1 className="text-7xl md:text-8xl lg:text-8xl font-black leading-tight text-white tracking-tight">
              Tu transformación bajo control
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto font-light">
              Monitorea tu salud, entrena con inteligencia y alcanza tus metas
            </p>
          </div>

          {/* Primary CTA Button */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 md:px-12 py-4 md:py-5 bg-[#74D834] text-[#0A0D0B] text-lg md:text-xl font-bold rounded-xl hover:bg-[#5fc921] transition-colors duration-200 flex items-center gap-3 group">
              Descargar Ahora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 md:px-12 py-4 md:py-5 border-2 border-white text-white text-lg md:text-xl font-bold rounded-xl hover:bg-white/10 transition-colors duration-200">
              Ver Demo
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pt-16 flex flex-col sm:flex-row gap-8 md:gap-12 justify-center items-center text-gray-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#74D834] rounded-full" />
              <span>500K+ Descargas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#74D834] rounded-full" />
              <span>4.8★ Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#74D834] rounded-full" />
              <span>10K+ Usuarios Activos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="text-white text-xs opacity-60">Desplázate para más</div>
      </div>
    </section>
  );
}
