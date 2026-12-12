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
    <section id="testimonials" className="py-20 sm:py-32 bg-gradient-to-b from-[#0A0D0B]/50 to-[#0A0D0B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Historias de Transformación
          </h2>
          <p className="text-lg text-[#A8AFA8] max-w-2xl mx-auto">
            Descubre cómo miles de usuarios han transformado su vida con Mi Salud Pro
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <TestimonialCard
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
              />
            </div>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { number: '50K+', label: 'Descargas' },
            { number: '4.9★', label: 'Calificación' },
            { number: '95%', label: 'Retención' },
            { number: '24/7', label: 'Soporte' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="text-center p-6 rounded-xl bg-[#0A0D0B]/50 border border-[#74D834]/10"
            >
              <p className="text-2xl sm:text-3xl font-bold text-[#74D834] mb-2">{stat.number}</p>
              <p className="text-xs sm:text-sm text-[#A8AFA8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
