import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ScreenshotCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const screenshots = [
    { id: 1, label: 'Dashboard de Progreso', icon: '📊' },
    { id: 2, label: 'Entrenamientos 3D', icon: '🏋️' },
    { id: 3, label: 'Escáner de Comidas', icon: '🍎' },
    { id: 4, label: 'Seguimiento GPS', icon: '🗺️' },
    { id: 5, label: 'Métricas de Salud', icon: '❤️' },
    { id: 6, label: 'Comunidad', icon: '👥' },
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Galería de la App
          </h2>
          <p className="text-lg text-[#A8AFA8]">
            Explora todas las funcionalidades de Mi Salud Pro
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#74D834]/10 to-[#0A0D0B]/50 border border-[#74D834]/20 p-8 sm:p-12 min-h-96">
            {/* Current Screenshot */}
            <div className="flex flex-col items-center justify-center h-80">
              <div className="text-7xl mb-4">{screenshots[currentIndex].icon}</div>
              <h3 className="text-2xl font-bold text-white text-center">
                {screenshots[currentIndex].label}
              </h3>
              <p className="text-[#A8AFA8] mt-2 text-center text-sm">
                Pantalla {currentIndex + 1} de {screenshots.length}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-[#74D834]/10 border border-[#74D834]/30 text-[#74D834] hover:bg-[#74D834]/20 transition-all duration-200"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {screenshots.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'bg-[#74D834] w-6' : 'bg-[#74D834]/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full bg-[#74D834]/10 border border-[#74D834]/30 text-[#74D834] hover:bg-[#74D834]/20 transition-all duration-200"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-12 overflow-x-auto">
          <div className="flex gap-4 pb-4">
            {screenshots.map((screenshot, idx) => (
              <button
                key={screenshot.id}
                onClick={() => setCurrentIndex(idx)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg flex items-center justify-center text-3xl transition-all duration-200 ${
                  idx === currentIndex
                    ? 'bg-[#74D834]/20 border-2 border-[#74D834] ring-2 ring-[#74D834]/30'
                    : 'bg-[#0A0D0B]/50 border border-[#74D834]/10 hover:border-[#74D834]/30'
                }`}
              >
                {screenshot.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
