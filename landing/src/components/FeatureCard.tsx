import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group relative rounded-2xl border border-[#74D834]/20 bg-gradient-to-br from-[#1a1d19]/60 via-[#0A0D0B]/80 to-[#0A0D0B] backdrop-blur-xl p-8 hover:border-[#74D834]/50 hover:bg-gradient-to-br hover:from-[#1a1d19]/80 hover:via-[#0A0D0B] transition-all duration-500 overflow-hidden">
      {/* Animated gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#74D834]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        <div className="mb-6 text-[#74D834] transform group-hover:scale-125 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#74D834] transition-colors duration-300">{title}</h3>
        <p className="text-sm text-[#A8AFA8] leading-relaxed group-hover:text-[#C8CFC8] transition-colors duration-300">{description}</p>
      </div>

      {/* Decorative accent */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#74D834]/20 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
