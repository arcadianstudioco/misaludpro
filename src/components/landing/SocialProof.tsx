import { Star } from 'lucide-react';

interface Stat {
  number: string;
  label: string;
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

const stats: Stat[] = [
  { number: '500K+', label: 'Descargas' },
  { number: '4.8★', label: 'Rating' },
  { number: '10K+', label: 'Usuarios Activos' },
  { number: '50M+', label: 'Entrenamientos Completados' },
];

const testimonials: Testimonial[] = [
  {
    name: 'María García',
    role: 'Atleta Amateur',
    content:
      'Mi Salud Pro cambió completamente mi forma de entrenar. Las rutinas personalizadas me ayudaron a perder 15kg en 3 meses sin lesionarme.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    rating: 5,
  },
  {
    name: 'Carlos López',
    role: 'Fitness Enthusiast',
    content:
      'La app es intuitiva y los datos son precisos. Me encanta poder compartir mi progreso con mis amigos y competir en la leaderboard.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 5,
  },
  {
    name: 'Ana Rodríguez',
    role: 'Nutricionista',
    content:
      'Recomiendo Mi Salud Pro a todos mis pacientes. La integración de nutrición y ejercicio es perfecta para un seguimiento integral.',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    rating: 5,
  },
];

export default function SocialProof() {
  return (
    <section className="relative w-full bg-[#0A0D0B] py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Stats Section */}
        <div className="mb-24 md:mb-32">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
              Números que Hablan
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-2 p-6 md:p-8 rounded-2xl bg-[#131A16] border border-white/10 hover:border-[#74D834]/30 transition-colors"
              >
                <div className="text-4xl md:text-5xl font-black text-[#74D834]">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div>
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
              Lo que Dicen Nuestros Usuarios
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Historias reales de transformación y éxito
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[#131A16] border border-white/10 hover:border-[#74D834]/20 transition-colors space-y-6"
              >
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#74D834] text-[#74D834]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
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
