import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Screenshot {
  id: number;
  image: string;
  title: string;
  description: string;
}

const screenshots: Screenshot[] = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1512941691920-25bda36e892d?w=600&q=80',
    title: 'Dashboard Principal',
    description: 'Vista general de tu progreso y actividades del día',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=600&q=80',
    title: 'Entrenamientos',
    description: 'Rutinas personalizadas con guía de ejercicios paso a paso',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&q=80',
    title: 'Nutrición',
    description: 'Seguimiento de alimentos y macronutrientes en tiempo real',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1476480862245-b74341cb2b8b?w=600&q=80',
    title: 'Estadísticas',
    description: 'Gráficos detallados de tu evolución y logros',
  },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === screenshots.length - 1 ? 0 : prev + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const current = screenshots[currentIndex];

  return (
    <section className="relative w-full bg-gradient-to-b from-[#0A0D0B] to-[#131A16] py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Explora la App
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Descubre todas las funciones que te ayudarán a alcanzar tus objetivos
          </p>
        </div>

        {/* Main Carousel */}
        <div className="space-y-8">
          {/* Large Image Display */}
          <div className="relative bg-[#131A16] rounded-3xl overflow-hidden border border-white/10 aspect-video md:aspect-auto md:h-[500px]">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                {current.title}
              </h3>
              <p className="text-gray-300 text-lg mt-2">{current.description}</p>
            </div>
          </div>

          {/* Thumbnails Navigation */}
          <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 md:justify-center">
            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex
                    ? 'border-[#74D834] scale-105'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <img
                  src={screenshot.image}
                  alt={screenshot.title}
                  className="w-24 h-24 md:w-32 md:h-32 object-cover"
                />
              </button>
            ))}
          </div>

          {/* Slide Counter */}
          <div className="text-center text-gray-400 text-sm">
            {currentIndex + 1} de {screenshots.length}
          </div>
        </div>
      </div>
    </section>
  );
}
