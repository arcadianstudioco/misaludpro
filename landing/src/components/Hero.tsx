export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Premium animated background with athlete theme */}
      <div className="absolute inset-0">
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0D0B] via-[#1a1d19] to-[#0A0D0B]" />
        
        {/* Animated gradient orbs - fitness theme */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#74D834]/20 to-transparent rounded-full blur-3xl opacity-40 animate-pulse" style={{ animation: 'pulse 8s ease-in-out infinite' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#74D834]/15 to-transparent rounded-full blur-3xl opacity-30 animate-pulse" style={{ animation: 'pulse 10s ease-in-out 2s infinite' }} />
        
        {/* Glassmorphism accent lines */}
        <div className="absolute top-20 right-20 w-72 h-1 bg-gradient-to-r from-[#74D834]/0 via-[#74D834]/20 to-[#74D834]/0 blur-xl" />
        <div className="absolute bottom-32 left-20 w-96 h-1 bg-gradient-to-r from-[#74D834]/0 via-[#74D834]/15 to-[#74D834]/0 blur-xl" />

        {/* Animated dots grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, #74D834 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content - Enhanced Typography */}
          <div className="animate-fade-in-up space-y-8">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
                Tu transformación,
                <span className="bg-gradient-to-r from-[#74D834] via-[#90e055] to-[#74D834] bg-clip-text text-transparent"> bajo control</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#A8AFA8] leading-relaxed max-w-lg">
                Entrena con IA, escanea tu comida y mide cada progreso. La app integral para atletas que quieren resultados reales.
              </p>
            </div>

            {/* CTA Buttons - Premium Design */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* App Store Button */}
              <button className="group relative px-8 sm:px-10 py-4 bg-gradient-to-br from-[#74D834] to-[#5fc21e] text-[#0A0D0B] rounded-2xl font-bold text-base sm:text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 transition-opacity" />
                <div className="relative flex items-center justify-center gap-3">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 13.5h.008v.008h-.008v-.008zm-1.5-6.5c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm0 6c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zM6.05 13.5h.008v.008h-.008v-.008zM4 6c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm0 6c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" />
                  </svg>
                  <span>App Store</span>
                </div>
              </button>

              {/* Google Play Button */}
              <button className="group relative px-8 sm:px-10 py-4 bg-[#1a1d19] border-2 border-[#74D834]/50 text-[#74D834] rounded-2xl font-bold text-base sm:text-lg hover:border-[#74D834] hover:bg-[#74D834]/10 transition-all duration-300 backdrop-blur-sm">
                <div className="relative flex items-center justify-center gap-3">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.609 22.186a1.5 1.5 0 0 1-2.608-1.06V2.874a1.5 1.5 0 0 1 2.608-1.06zm16.288 3.652l-5.701 5.534L19.897 12l-5.701 5.534 5.701 5.534a1.5 1.5 0 0 0 2.608-1.06V2.874a1.5 1.5 0 0 0-2.608-1.408z" />
                  </svg>
                  <span>Google Play</span>
                </div>
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#74D834]/5 border border-[#74D834]/20 backdrop-blur-sm">
                <span className="text-sm font-semibold text-[#74D834]">✓ 500K+ descargas</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#74D834]/5 border border-[#74D834]/20 backdrop-blur-sm">
                <span className="text-sm font-semibold text-[#74D834]">✓ 4.8★ rating</span>
              </div>
            </div>
          </div>

          {/* Right Visual - Premium Phone Mockup */}
          <div className="relative h-96 sm:h-full min-h-[500px] flex items-center justify-center group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#74D834]/30 via-transparent to-transparent rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Phone Frame - Glassmorphism */}
            <div className="relative w-64 sm:w-80 aspect-[9/19] bg-gradient-to-br from-[#1a1d19]/80 via-[#0A0D0B]/90 to-[#000000] rounded-[3rem] border-8 border-[#2a2d2a] shadow-2xl backdrop-blur-xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
              {/* Phone screen content - gradient background simulating fitness app */}
              <div className="absolute inset-6 bg-gradient-to-br from-[#74D834]/20 via-[#1a1d19] to-[#0A0D0B] rounded-2xl flex flex-col items-center justify-center overflow-hidden">
                {/* Animated fitness icon/content */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="text-6xl sm:text-8xl animate-bounce" style={{ animationDuration: '3s' }}>💪</div>
                </div>
                
                {/* Screen UI elements */}
                <div className="relative w-full h-full flex flex-col justify-between p-6 text-center">
                  <div className="space-y-3">
                    <div className="h-6 bg-gradient-to-r from-[#74D834]/30 to-transparent rounded-lg w-20 mx-auto" />
                    <div className="h-4 bg-[#74D834]/20 rounded w-32 mx-auto" />
                  </div>
                  <div className="space-y-2 pb-8">
                    <div className="h-12 bg-gradient-to-r from-[#74D834]/40 via-[#74D834]/20 to-transparent rounded-lg" />
                    <div className="h-10 bg-[#74D834]/15 rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-10" />
            </div>

            {/* Decorative dots around phone */}
            <div className="absolute -top-10 -right-10 w-20 h-20 border border-[#74D834]/20 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-16 h-16 border border-[#74D834]/10 rounded-full" />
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
