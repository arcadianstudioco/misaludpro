import TestimonialCard from './TestimonialCard';

export default function Testimonials() {
  const testimonials = [
    {
      quote: 'Mi Salud Pro cambió completamente mi forma de entrenar. Los entrenamientos 3D me enseñaron la forma correcta y he visto resultados increíbles en 3 meses.',
      author: 'María González',
      role: 'Usuaria Premium',
    },
    {
      quote: 'El escáner IA de comidas es increíble. No tengo que contar calorías manualmente, simplemente fotografío y la app hace todo. Ha transformado mi nutrición.',
      author: 'Carlos López',
      role: 'Influencer Fitness',
    },
    {
      quote: 'Como mujer, el módulo de suelo pélvico es exactamente lo que estaba buscando. Finalmente una app integral que se preocupa por mi salud completa.',
      author: 'Ana Martínez',
      role: 'Fisioterapeuta',
    },
    {
      quote: 'La precisión del seguimiento de mis entrenamientos con GPS es sorprendente. Ahora puedo comparar mis rutas y ver cómo mejoro cada semana.',
      author: 'Juan Rodríguez',
      role: 'Corredor Maratón',
    },
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-gradient-to-b from-[#0A0D0B] via-[#0A0D0B]/95 to-[#0A0D0B] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#74D834]/10 to-transparent rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Historias de Transformación
          </h2>
          <p className="text-lg sm:text-xl text-[#A8AFA8] max-w-3xl mx-auto leading-relaxed">
            Descubre cómo miles de usuarios han transformado su vida con Mi Salud Pro
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
              <TestimonialCard
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
              />
            </div>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-20 border-t border-[#74D834]/10">
          {[
            { number: '500K+', label: 'Descargas' },
            { number: '4.9★', label: 'Calificación' },
            { number: '95%', label: 'Retención' },
            { number: '24/7', label: 'Soporte' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#1a1d19]/60 via-[#0A0D0B]/80 to-[#0A0D0B] border border-[#74D834]/15 hover:border-[#74D834]/40 transition-all duration-300 backdrop-blur-sm group"
            >
              <p className="text-3xl sm:text-4xl font-bold text-[#74D834] mb-2 group-hover:scale-110 transition-transform duration-300">{stat.number}</p>
              <p className="text-xs sm:text-sm text-[#A8AFA8] group-hover:text-[#C8CFC8] transition-colors">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
