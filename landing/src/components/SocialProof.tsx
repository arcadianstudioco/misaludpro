export default function SocialProof() {
  const stats = [
    { number: '500K+', label: 'descargas' },
    { number: '4.8★', label: 'de 50K reviews' },
    { number: '10K+', label: 'usuarios activos' },
  ];

  const testimonials = [
    {
      name: 'Carlos Rodríguez',
      role: 'Atleta profesional',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      text: 'Mi Salud Pro transformó completamente mi entrenamiento. Los ejercicios 3D son increíbles y el seguimiento en tiempo real me motivó a llegar más lejos.',
    },
    {
      name: 'María González',
      role: 'Nutricionista',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      text: 'Como profesional de salud, me impresiona la precisión del análisis de macros. Recomiendo esta app a todos mis clientes.',
    },
    {
      name: 'Juan López',
      role: 'Empresario fitness',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      text: 'Los datos y gráficos me ayudan a medir cada progreso. Increíble herramienta para quien quiere resultados reales.',
    },
  ];

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden bg-[#0A0D0B]" id="testimonials">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d19]/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 animate-fade-in-up">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl bg-[#1a1d19]/50 border border-[#74D834]/20 backdrop-blur-sm hover:border-[#74D834]/50 transition-all duration-300"
            >
              <div className="text-4xl sm:text-5xl font-bold text-[#74D834] mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-[#A8AFA8]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-16">
            Lo que dicen nuestros usuarios
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[#1a1d19]/50 border border-[#74D834]/20 backdrop-blur-sm hover:border-[#74D834]/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#74D834]">
                      ★
                    </span>
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-[#A8AFA8] mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-[#74D834]">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
