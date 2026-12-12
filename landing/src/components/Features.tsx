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
    <section id="features" className="py-20 sm:py-32 bg-gradient-to-b from-[#0A0D0B] to-[#0A0D0B]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Características Principales
          </h2>
          <p className="text-lg text-[#A8AFA8] max-w-2xl mx-auto">
            Todo lo que necesitas para transformar tu cuerpo y tu salud en una sola plataforma.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Tecnología IA', icon: '🤖' },
            { label: 'Seguimiento GPS', icon: '📍' },
            { label: 'Suelo Pélvico', icon: '💪' },
            { label: 'Sin Paywall', icon: '✨' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#0A0D0B]/50 border border-[#74D834]/10 p-4 text-center hover:border-[#74D834]/30 transition-all duration-300"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-xs sm:text-sm font-semibold text-white">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
