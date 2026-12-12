interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export default function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <div className="rounded-2xl bg-[#0A0D0B]/50 backdrop-blur-md border border-[#74D834]/10 p-6">
      <div className="mb-4 text-[#74D834] text-lg">★★★★★</div>
      <p className="text-sm text-[#A8AFA8] mb-4 italic leading-relaxed">
        "{quote}"
      </p>
      <div>
        <p className="font-bold text-white text-sm">{author}</p>
        <p className="text-xs text-[#74D834]">{role}</p>
      </div>
    </div>
  );
}
