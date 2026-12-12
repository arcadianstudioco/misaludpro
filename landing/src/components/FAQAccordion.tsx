import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQAccordionProps {
  question: string;
  answer: string;
}

export default function FAQAccordion({ question, answer }: FAQAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#74D834]/10 last:border-b-0 group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between hover:bg-[#74D834]/5 transition-all duration-300 rounded-lg px-2"
      >
        <span className="text-left font-semibold text-white text-base group-hover:text-[#74D834] transition-colors duration-300">{question}</span>
        <ChevronDown
          size={24}
          className={`text-[#74D834] transition-all duration-300 flex-shrink-0 ml-4 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="pb-6 px-2 text-base text-[#A8AFA8] leading-relaxed animate-fade-in-up group-hover:text-[#C8CFC8] transition-colors duration-300">
          {answer}
        </div>
      )}
    </div>
  );
}
