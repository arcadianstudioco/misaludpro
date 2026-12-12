import { Activity, Zap, TrendingUp } from 'lucide-react';
import FeatureCard from './FeatureCard';

export default function Features() {
  const features = [
    {
      icon: <Activity size={32} />,
      title: 'Entrenamientos 3D',
      description:
        'Acceso a rutinas personalizadas con animaciones 3D detalladas para cada ejercicio. Aprende la forma correcta y maximiza resultados.',
    },
    {
      icon: <Zap size={32} />,
      title: 'Escáner IA de Comidas',
      description:
        'Fotografía tus comidas y nuestra IA analiza automáticamente calorías, macros y micronutrientes en segundos.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Seguimiento Completo',
      description:
        'Dashboard de progreso con gráficos en tiempo real. Mide peso, medidas, fuerza y sigue el impacto de tus decisiones.',
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-32 bg-gradient-to-b from-[#0A0D0B] to-[#0A0D0B]/95 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#74D834]/10 to-transparent rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Características Principales
          </h2>
          <p className="text-lg sm:text-xl text-[#A8AFA8] max-w-3xl mx-auto leading-relaxed">
            Todo lo que necesitas para transformar tu cuerpo y tu salud en una sola plataforma potenciada por IA
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mt-20 pt-20 border-t border-[#74D834]/10">
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
            Más funcionalidades incluidas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'IA Inteligente', icon: '🤖', description: 'Entrenamientos personalizados' },
              { label: 'GPS Preciso', icon: '📍', description: 'Seguimiento outdoor' },
              { label: 'Suelo Pélvico', icon: '💪', description: 'Salud integral' },
              { label: 'Sin Límites', icon: '✨', description: 'Acceso completo' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-gradient-to-br from-[#1a1d19]/60 via-[#0A0D0B]/80 to-[#0A0D0B] border border-[#74D834]/15 p-6 text-center hover:border-[#74D834]/40 transition-all duration-300 backdrop-blur-sm group"
              >
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                <p className="font-semibold text-white text-sm sm:text-base mb-1 group-hover:text-[#74D834] transition-colors">{item.label}</p>
                <p className="text-xs text-[#A8AFA8] group-hover:text-[#C8CFC8] transition-colors">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
