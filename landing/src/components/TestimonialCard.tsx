interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export default function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <div className="group relative rounded-2xl bg-gradient-to-br from-[#1a1d19]/60 via-[#0A0D0B]/80 to-[#0A0D0B] backdrop-blur-xl border border-[#74D834]/15 p-8 hover:border-[#74D834]/40 transition-all duration-500 overflow-hidden">
      {/* Animated gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#74D834]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        {/* Stars */}
        <div className="mb-4 text-[#74D834] text-lg group-hover:scale-110 transition-transform duration-300">
          ★★★★★
        </div>

        {/* Quote */}
        <p className="text-base text-[#A8AFA8] mb-6 leading-relaxed group-hover:text-[#C8CFC8] transition-colors duration-300">
          "{quote}"
        </p>

        {/* Author Info */}
        <div className="border-t border-[#74D834]/20 pt-4">
          <p className="font-bold text-white text-base group-hover:text-[#74D834] transition-colors duration-300">{author}</p>
          <p className="text-sm text-[#74D834]/80 group-hover:text-[#74D834] transition-colors duration-300">{role}</p>
        </div>
      </div>

      {/* Decorative accent */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#74D834]/20 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
