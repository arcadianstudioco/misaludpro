import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="rounded-2xl border border-[#74D834]/20 bg-[#0A0D0B]/50 backdrop-blur-md p-6 hover:border-[#74D834]/40 transition-all duration-300">
      <div className="mb-4 text-[#74D834]">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-white">{title}</h3>
      <p className="text-sm text-[#A8AFA8] leading-relaxed">{description}</p>
    </div>
  );
}
