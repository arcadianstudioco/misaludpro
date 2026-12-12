import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQAccordionProps {
  question: string;
  answer: string;
}

export default function FAQAccordion({ question, answer }: FAQAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#74D834]/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between hover:bg-[#0A0D0B]/30 transition-colors duration-200"
      >
        <span className="text-left font-semibold text-white">{question}</span>
        <ChevronDown
          size={20}
          className={`text-[#74D834] transition-transform duration-300 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="pb-4 text-sm text-[#A8AFA8] leading-relaxed animate-fade-in-up">
          {answer}
        </div>
      )}
    </div>
  );
}
