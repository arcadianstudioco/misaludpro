import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ScreenshotCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const screenshots = [
    { 
      id: 1, 
      label: 'Tu Resumen Diario', 
      description: 'Dashboard con todas tus métricas en un solo lugar',
      src: '/01. Mi Salud Pro_ Tu Resumen Diario.webp'
    },
    { 
      id: 2, 
      label: 'Entrena a tu Ritmo', 
      description: 'Rutinas personalizadas con guías de entrenamiento',
      src: '/02. Mi Salud Pro_ Entrena a tu ritmo.webp'
    },
    { 
      id: 3, 
      label: 'Controla tu Progreso', 
      description: 'Seguimiento completo de medidas y estadísticas',
      src: '/04. Mi Salud Pro_ Controla Tu Progreso.webp'
    },
    { 
      id: 4, 
      label: 'Tu Bienestar', 
      description: 'Hábitos diarios y recordatorios personalizados',
      src: '/05. Mi Salud Pro_ Tu bienestar en tus manos.webp'
    },
    { 
      id: 5, 
      label: 'Corre y Supera Límites', 
      description: 'Entrenamientos al aire libre con GPS integrado',
      src: '/06. Mi Salud Pro_ Corre y supera límites.webp'
    },
    { 
      id: 6, 
      label: 'Logra y Gana', 
      description: 'Badges y logros para motivarte en tu camino',
      src: '/07. Mi Salud Pro_ Logra y Gana.webp'
    },
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-32 bg-gradient-to-b from-[#0A0D0B] via-[#0A0D0B]/95 to-[#0A0D0B] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-[#74D834]/10 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Galería de Pantallas
          </h2>
          <p className="text-lg sm:text-xl text-[#A8AFA8]">
            Descubre todas las funcionalidades de Mi Salud Pro
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1d19]/80 via-[#0A0D0B]/90 to-[#0A0D0B] border border-[#74D834]/20 backdrop-blur-xl p-8 sm:p-12 lg:p-16 shadow-2xl">
            {/* Current Screenshot */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
              {/* Screenshot Image */}
              <div className="flex-1 flex items-center justify-center">
                <div className="relative w-full max-w-sm">
                  <div className="absolute -inset-4 bg-gradient-to-br from-[#74D834]/20 via-transparent to-transparent rounded-3xl blur-2xl" />
                  <img
                    key={screenshots[currentIndex].src}
                    src={screenshots[currentIndex].src}
                    alt={screenshots[currentIndex].label}
                    className="relative w-full h-auto rounded-2xl shadow-2xl border border-[#74D834]/30 object-cover animate-fade-in-up"
                    style={{ maxHeight: '600px' }}
                  />
                </div>
              </div>

              {/* Screenshot Info */}
              <div className="flex-1 text-center lg:text-left space-y-6">
                <div>
                  <h3 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                    {screenshots[currentIndex].label}
                  </h3>
                  <p className="text-lg sm:text-lg text-[#A8AFA8] leading-relaxed">
                    {screenshots[currentIndex].description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#74D834]/10 to-[#74D834]/5 border border-[#74D834]/30 backdrop-blur-sm">
                  <span className="text-sm font-bold text-[#74D834]">
                    {currentIndex + 1} / {screenshots.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-12 lg:mt-16">
            <button
              onClick={prev}
              className="p-4 rounded-full bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 border border-[#74D834]/30 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 hover:border-[#74D834]/50 transition-all duration-300 group shadow-lg"
              aria-label="Pantalla anterior"
            >
              <ChevronLeft size={28} className="group-hover:scale-125 transition-transform" />
            </button>

            {/* Indicators */}
            <div className="flex gap-3">
              {screenshots.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    idx === currentIndex 
                      ? 'bg-[#74D834] w-10 h-3 shadow-lg' 
                      : 'bg-[#74D834]/30 w-3 h-3 hover:bg-[#74D834]/60'
                  }`}
                  aria-label={`Ir a pantalla ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-4 rounded-full bg-gradient-to-br from-[#74D834]/20 to-[#74D834]/10 border border-[#74D834]/30 text-[#74D834] hover:from-[#74D834]/30 hover:to-[#74D834]/20 hover:border-[#74D834]/50 transition-all duration-300 group shadow-lg"
              aria-label="Siguiente pantalla"
            >
              <ChevronRight size={28} className="group-hover:scale-125 transition-transform" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="mt-16 overflow-x-auto pb-4">
            <div className="flex gap-4 px-2">
              {screenshots.map((screenshot, idx) => (
                <button
                  key={screenshot.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`flex-shrink-0 relative rounded-lg overflow-hidden transition-all duration-300 group ${
                    idx === currentIndex
                      ? 'ring-3 ring-[#74D834] ring-offset-2 ring-offset-[#0A0D0B] h-28 w-20 shadow-lg'
                      : 'h-24 w-18 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Ir a ${screenshot.label}`}
                >
                  <img
                    src={screenshot.src}
                    alt={screenshot.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                  <div className={`absolute inset-0 ${idx === currentIndex ? 'bg-[#74D834]/5' : 'bg-black/40 group-hover:bg-black/20'} transition-colors`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
