export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20" id="hero">
      {/* Premium animated background */}
      <div className="absolute inset-0">
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0D0B] via-[#1a1d19] to-[#0A0D0B]" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#74D834]/15 to-transparent rounded-full blur-3xl opacity-40" style={{ animation: 'pulse 8s ease-in-out infinite' }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#74D834]/10 to-transparent rounded-full blur-3xl opacity-30" style={{ animation: 'pulse 10s ease-in-out 2s infinite' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up space-y-8">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                Tu transformación
                <br />
                <span className="bg-gradient-to-r from-[#74D834] via-[#90e055] to-[#74D834] bg-clip-text text-transparent">bajo control</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#A8AFA8] leading-relaxed max-w-lg">
                Entrena con IA, escanea tu comida y mide cada progreso. La app integral para atletas que quieren resultados reales.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group relative px-10 py-4 bg-gradient-to-br from-[#74D834] to-[#5fc21e] text-[#0A0D0B] rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="relative">Descargar Ahora</span>
              </button>

              <a href="#features" className="px-10 py-4 bg-[#1a1d19] border-2 border-[#74D834]/50 text-[#74D834] rounded-2xl font-bold text-lg hover:border-[#74D834] hover:bg-[#74D834]/10 transition-all duration-300 text-center">
                Explorar
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="px-4 py-2 rounded-full bg-[#74D834]/5 border border-[#74D834]/20 backdrop-blur-sm">
                <span className="text-sm font-semibold text-[#74D834]">✓ 500K+ descargas</span>
              </div>
              <div className="px-4 py-2 rounded-full bg-[#74D834]/5 border border-[#74D834]/20 backdrop-blur-sm">
                <span className="text-sm font-semibold text-[#74D834]">✓ 4.8★ de 50K reviews</span>
              </div>
            </div>
          </div>

          {/* Right Visual - Hero Image */}
          <div className="relative h-96 sm:h-full min-h-[500px] flex items-center justify-center group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#74D834]/20 via-transparent to-transparent rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
              alt="Deportista entrenando"
              loading="eager"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </section>
  );
}
