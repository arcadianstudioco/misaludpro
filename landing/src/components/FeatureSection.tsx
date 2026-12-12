interface FeatureSectionProps {
  layout: 'left' | 'right';
  headline: string;
  subheadline: string;
  cta: string;
  imageUrl: string;
  imageAlt: string;
}

export default function FeatureSection({
  layout,
  headline,
  subheadline,
  cta,
  imageUrl,
  imageAlt,
}: FeatureSectionProps) {
  const isLeft = layout === 'left';

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden bg-[#0A0D0B]" id="features">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d19]/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <div
            className={`animate-fade-in-up space-y-8 ${
              !isLeft ? 'lg:order-2' : ''
            }`}
          >
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {headline}
              </h2>
              <p className="text-lg sm:text-xl text-[#A8AFA8] leading-relaxed max-w-lg">
                {subheadline}
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="group relative px-8 sm:px-10 py-4 bg-[#74D834] text-[#0A0D0B] rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:bg-[#90e055] transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="relative">{cta}</span>
              </button>
            </div>
          </div>

          {/* Image Side */}
          <div
            className={`relative h-96 sm:h-full min-h-[400px] flex items-center justify-center group ${
              !isLeft ? 'lg:order-1' : ''
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#74D834]/20 via-transparent to-transparent rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <img
              src={imageUrl}
              alt={imageAlt}
              loading="lazy"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
