import { Apple, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#74D834]/5 via-[#0A0D0B] to-[#0A0D0B] pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(0deg, transparent 24%, rgba(116, 216, 52, 0.05) 25%, rgba(116, 216, 52, 0.05) 26%, transparent 27%, transparent 74%, rgba(116, 216, 52, 0.05) 75%, rgba(116, 216, 52, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(116, 216, 52, 0.05) 25%, rgba(116, 216, 52, 0.05) 26%, transparent 27%, transparent 74%, rgba(116, 216, 52, 0.05) 75%, rgba(116, 216, 52, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Tu transformación,
              <span className="text-[#74D834]"> bajo control</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#A8AFA8] mb-8 leading-relaxed">
              Entrena, nutre y mide tu progreso en una sola app. Tecnología IA, seguimiento GPS y análisis completo de tu salud.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-[#74D834] text-[#0A0D0B] rounded-xl font-semibold hover:bg-[#74D834]/90 transition-all duration-200 group">
                <Apple size={20} className="group-hover:scale-110 transition-transform" />
                <span>App Store</span>
              </button>
              <button className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 border-2 border-[#74D834]/50 text-[#74D834] rounded-xl font-semibold hover:border-[#74D834] hover:bg-[#74D834]/5 transition-all duration-200 group">
                <Play size={20} className="group-hover:scale-110 transition-transform" />
                <span>Google Play</span>
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 sm:h-full min-h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#74D834]/20 to-transparent rounded-3xl blur-3xl opacity-50" />
            <div className="relative w-56 h-96 sm:w-72 sm:h-full max-h-96 bg-gradient-to-b from-[#74D834]/10 to-[#0A0D0B]/50 rounded-3xl border border-[#74D834]/30 backdrop-blur-md shadow-2xl flex items-center justify-center">
              <div className="text-center text-[#74D834]/50">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-sm">Mockup App</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
