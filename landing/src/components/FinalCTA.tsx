export default function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0D0B] via-[#1a1d19]/50 to-[#74D834]/5" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
          Comienza tu <span className="text-[#74D834]">transformación hoy</span>
        </h2>

        <p className="text-xl sm:text-2xl text-[#A8AFA8] mb-12 max-w-2xl mx-auto">
          Únete a miles de usuarios que ya están viendo resultados reales.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center sm:items-stretch flex-wrap">
          {/* App Store */}
          <button className="group relative px-10 py-4 bg-gradient-to-br from-[#74D834] to-[#5fc21e] text-[#0A0D0B] rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden whitespace-nowrap">
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="relative">📱 App Store</span>
          </button>

          {/* Google Play */}
          <button className="group relative px-10 py-4 bg-gradient-to-br from-[#74D834] to-[#5fc21e] text-[#0A0D0B] rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden whitespace-nowrap">
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="relative">▶ Google Play</span>
          </button>
        </div>

        {/* Secondary text */}
        <p className="text-[#A8AFA8] mt-8">
          Gratis. Sin tarjeta de crédito requerida.
        </p>
      </div>
    </section>
  );
}
