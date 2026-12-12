import { Activity, Heart, TrendingUp } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Activity className="w-16 h-16 text-[#74D834]" />,
    title: 'Entrena Inteligente',
    description:
      'Rutinas personalizadas adaptadas a tu nivel de fitness con seguimiento en tiempo real de cada ejercicio',
  },
  {
    icon: <Heart className="w-16 h-16 text-[#74D834]" />,
    title: 'Monitorea tu Salud',
    description:
      'Seguimiento completo de ritmo cardíaco, calorías, nutrición y metricas de bienestar en un solo lugar',
  },
  {
    icon: <TrendingUp className="w-16 h-16 text-[#74D834]" />,
    title: 'Visualiza tu Progreso',
    description:
      'Gráficos detallados y estadísticas visuales que motivan tu transformación día a día',
  },
];

export default function Features() {
  return (
    <section className="relative w-full bg-[#0A0D0B] py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-24">
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Características Principales
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Todo lo que necesitas para transformar tu cuerpo y tu mente
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-6"
            >
              {/* Icon */}
              <div className="p-6 bg-[#131A16] rounded-2xl border border-white/10 hover:border-[#74D834]/30 transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-3xl md:text-2xl font-bold text-white">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-lg leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Image */}
        <div className="mt-24 md:mt-32 rounded-3xl overflow-hidden border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=1200&q=80"
            alt="App Dashboard"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
